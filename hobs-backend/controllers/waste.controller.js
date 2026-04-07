const WasteReport = require("../models/WasteReport.model");
const { sendNotification } = require("../utils/helpers");

// POST /api/waste/report
const createReport = async (req, res) => {
  try {
    const { location, description, wasteType, severity, communityId, lat, lng } = req.body;

    const images = req.files
      ? req.files.map((f) => ({ url: f.path, publicId: f.filename }))
      : [];

    const report = await WasteReport.create({
      user: req.user._id,
      images,
      location,
      description,
      wasteType: wasteType || "household",
      severity: severity || "medium",
      community: communityId || req.user.community || null,
      coordinates: lat && lng ? { lat: parseFloat(lat), lng: parseFloat(lng) } : undefined,
    });

    await report.populate("user", "name email");

    // Notify all admins via socket
    req.io.emit("new_waste_report", {
      reportId: report._id,
      location: report.location,
      severity: report.severity,
      reportedBy: req.user.name,
    });

    res.status(201).json({ message: "Waste report submitted successfully.", report });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/waste  (admin sees all; client sees own)
const getReports = async (req, res) => {
  try {
    const { status, page = 1, limit = 20, community } = req.query;
    const filter = {};

    if (req.user.role === "client") filter.user = req.user._id;
    if (status) filter.status = status;
    if (community) filter.community = community;

    const reports = await WasteReport.find(filter)
      .populate("user", "name email phone")
      .populate("community", "name location")
      .populate("confirmedBy", "name")
      .populate("collectedBy", "name")
      .skip((page - 1) * limit)
      .limit(Number(limit))
      .sort({ createdAt: -1 });

    const total = await WasteReport.countDocuments(filter);
    res.json({ reports, total, page: Number(page) });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/waste/:id
const getReportById = async (req, res) => {
  try {
    const report = await WasteReport.findById(req.params.id)
      .populate("user", "name email phone")
      .populate("community", "name location")
      .populate("confirmedBy collectedBy", "name");

    if (!report) return res.status(404).json({ message: "Report not found." });

    // Clients can only view their own reports
    if (req.user.role === "client" && report.user._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Access denied." });
    }

    res.json({ report });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// PUT /api/waste/:id/confirm  (admin only)
const confirmReport = async (req, res) => {
  try {
    const report = await WasteReport.findById(req.params.id).populate("user", "name");
    if (!report) return res.status(404).json({ message: "Report not found." });

    report.status = "confirmed";
    report.confirmedBy = req.user._id;
    report.confirmedAt = new Date();
    report.adminNotes = req.body.adminNotes || report.adminNotes;
    await report.save();

    // Notify the reporter
    await sendNotification(req.io, {
      userId: report.user._id,
      type: "waste_confirmed",
      title: "Waste Report Confirmed ✅",
      message: `Your waste report at "${report.location}" has been confirmed by our team.`,
      link: `/waste/${report._id}`,
    });

    res.json({ message: "Report confirmed.", report });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// PUT /api/waste/:id/collect  (pickup agent)
const collectReport = async (req, res) => {
  try {
    const report = await WasteReport.findById(req.params.id).populate("user", "name");
    if (!report) return res.status(404).json({ message: "Report not found." });

    report.status = "collected";
    report.collectedBy = req.user._id;
    report.collectedAt = new Date();
    await report.save();

    // Notify reporter
    await sendNotification(req.io, {
      userId: report.user._id,
      type: "waste_collected",
      title: "Waste Collected ♻️",
      message: `The waste at "${report.location}" has been collected. Thank you for reporting!`,
    });

    res.json({ message: "Report marked as collected.", report });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// PUT /api/waste/:id/reject  (admin only)
const rejectReport = async (req, res) => {
  try {
    const report = await WasteReport.findById(req.params.id);
    if (!report) return res.status(404).json({ message: "Report not found." });

    report.status = "rejected";
    report.adminNotes = req.body.reason || "Report rejected.";
    await report.save();

    await sendNotification(req.io, {
      userId: report.user,
      type: "system",
      title: "Waste Report Rejected",
      message: `Your report was rejected. Reason: ${report.adminNotes}`,
    });

    res.json({ message: "Report rejected.", report });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { createReport, getReports, getReportById, confirmReport, collectReport, rejectReport };

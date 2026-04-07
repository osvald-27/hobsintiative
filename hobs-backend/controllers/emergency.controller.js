const EmergencyCall = require("../models/EmergencyCall.model");
const { sendNotification } = require("../utils/helpers");
const User = require("../models/User.model");

// POST /api/emergency  (any authenticated user or public)
const createEmergency = async (req, res) => {
  try {
    const { location, description, severity, callerName, callerPhone } = req.body;

    const emergency = await EmergencyCall.create({
      caller: req.user?._id || null,
      callerName: callerName || req.user?.name,
      callerPhone: callerPhone || req.user?.phone,
      location,
      description,
      severity: severity || "high",
    });

    // Broadcast to all admins via socket
    req.io.emit("emergency_alert", {
      emergencyId: emergency._id,
      location,
      severity: emergency.severity,
      callerName: emergency.callerName,
      createdAt: emergency.createdAt,
    });

    // Notify all admin users
    const admins = await User.find({ role: "admin" }).select("_id");
    admins.forEach(async (admin) => {
      await sendNotification(req.io, {
        userId: admin._id,
        type: "emergency",
        title: `🚨 Emergency Alert — ${severity?.toUpperCase() || "HIGH"}`,
        message: `Emergency reported at ${location}: ${description}`,
        link: `/emergency/${emergency._id}`,
        metadata: { emergencyId: emergency._id },
      });
    });

    res.status(201).json({
      message: "Emergency reported. Our team has been alerted.",
      emergency,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/emergency  (admin only)
const getEmergencies = async (req, res) => {
  try {
    const { status } = req.query;
    const filter = status ? { status } : {};
    const emergencies = await EmergencyCall.find(filter)
      .populate("caller", "name email phone")
      .populate("assignedTo", "name phone")
      .sort({ createdAt: -1 });

    res.json({ emergencies });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// PUT /api/emergency/:id/acknowledge  (admin)
const acknowledgeEmergency = async (req, res) => {
  try {
    const emergency = await EmergencyCall.findByIdAndUpdate(
      req.params.id,
      { status: "acknowledged", assignedTo: req.user._id },
      { new: true }
    );
    if (!emergency) return res.status(404).json({ message: "Emergency not found." });

    req.io.emit("emergency_update", { emergencyId: emergency._id, status: "acknowledged" });

    if (emergency.caller) {
      await sendNotification(req.io, {
        userId: emergency.caller,
        type: "emergency",
        title: "Emergency Acknowledged ✅",
        message: "Your emergency report has been acknowledged. Help is on the way.",
      });
    }

    res.json({ message: "Emergency acknowledged.", emergency });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// PUT /api/emergency/:id/resolve  (admin)
const resolveEmergency = async (req, res) => {
  try {
    const emergency = await EmergencyCall.findByIdAndUpdate(
      req.params.id,
      { status: "resolved", resolvedAt: new Date(), adminNotes: req.body.notes },
      { new: true }
    );
    if (!emergency) return res.status(404).json({ message: "Emergency not found." });

    req.io.emit("emergency_update", { emergencyId: emergency._id, status: "resolved" });
    res.json({ message: "Emergency resolved.", emergency });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { createEmergency, getEmergencies, acknowledgeEmergency, resolveEmergency };

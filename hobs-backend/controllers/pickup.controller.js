const PickupRequest = require("../models/PickupRequest.model");
const User = require("../models/User.model");
const { sendNotification } = require("../utils/helpers");

const RATE_PER_BAG = () => parseInt(process.env.RATE_PER_BAG) || 500;

// POST /api/pickup/request
const createRequest = async (req, res) => {
  try {
    const { wasteType, bags, address, scheduledDate, scheduledTime, clientNotes, lat, lng } = req.body;

    if (!bags || bags < 1) {
      return res.status(400).json({ message: "At least 1 bag is required." });
    }

    const price = Number(bags) * RATE_PER_BAG();

    const pickup = await PickupRequest.create({
      client: req.user._id,
      wasteType: wasteType || "household",
      bags: Number(bags),
      price,
      address,
      scheduledDate,
      scheduledTime,
      clientNotes,
      community: req.user.community || null,
      coordinates: lat && lng ? { lat: parseFloat(lat), lng: parseFloat(lng) } : undefined,
    });

    await pickup.populate("client", "name email phone");

    // Alert admins of new pickup request
    req.io.emit("new_pickup_request", {
      pickupId: pickup._id,
      client: req.user.name,
      bags,
      scheduledDate,
    });

    res.status(201).json({
      message: "Pickup request submitted.",
      pickup,
      priceSummary: {
        bags: Number(bags),
        ratePerBag: RATE_PER_BAG(),
        total: price,
        currency: "FCFA",
      },
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/pickup  — admin sees all, client/agent sees their own
const getPickups = async (req, res) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;
    const filter = {};

    if (req.user.role === "client")  filter.client = req.user._id;
    if (req.user.role === "pickup")  filter.pickupAgent = req.user._id;
    if (status) filter.status = status;

    const pickups = await PickupRequest.find(filter)
      .populate("client", "name email phone address")
      .populate("pickupAgent", "name phone")
      .skip((page - 1) * limit)
      .limit(Number(limit))
      .sort({ createdAt: -1 });

    const total = await PickupRequest.countDocuments(filter);
    res.json({ pickups, total, page: Number(page) });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/pickup/:id
const getPickupById = async (req, res) => {
  try {
    const pickup = await PickupRequest.findById(req.params.id)
      .populate("client", "name email phone address")
      .populate("pickupAgent", "name phone assignedZone");

    if (!pickup) return res.status(404).json({ message: "Pickup not found." });

    // Access control
    if (
      req.user.role === "client" &&
      pickup.client._id.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({ message: "Access denied." });
    }

    res.json({ pickup });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// PUT /api/pickup/:id/assign  (admin assigns a pickup agent)
const assignAgent = async (req, res) => {
  try {
    const { agentId } = req.body;
    const pickup = await PickupRequest.findById(req.params.id).populate("client", "name");
    if (!pickup) return res.status(404).json({ message: "Pickup not found." });

    const agent = await User.findOne({ _id: agentId, role: "pickup" });
    if (!agent) return res.status(404).json({ message: "Pickup agent not found." });

    pickup.pickupAgent = agentId;
    pickup.status = "assigned";
    pickup.assignedAt = new Date();
    await pickup.save();

    // Notify client
    await sendNotification(req.io, {
      userId: pickup.client._id,
      type: "pickup_assigned",
      title: "Pickup Agent Assigned 🚛",
      message: `${agent.name} has been assigned to your pickup on ${new Date(pickup.scheduledDate).toDateString()}.`,
      link: `/pickup/${pickup._id}`,
    });

    // Notify agent
    await sendNotification(req.io, {
      userId: agentId,
      type: "pickup_assigned",
      title: "New Pickup Assigned",
      message: `You have a new pickup request from ${pickup.client.name} on ${new Date(pickup.scheduledDate).toDateString()}.`,
      link: `/pickup/${pickup._id}`,
    });

    res.json({ message: "Agent assigned successfully.", pickup });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// PUT /api/pickup/:id/checklist  (pickup agent updates checklist)
const updateChecklist = async (req, res) => {
  try {
    const pickup = await PickupRequest.findById(req.params.id);
    if (!pickup) return res.status(404).json({ message: "Pickup not found." });

    if (pickup.pickupAgent?.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not your assigned pickup." });
    }

    const { arrived, bagsVerified, wasteLoaded, receiptIssued } = req.body;
    if (arrived       !== undefined) pickup.checklist.arrived       = arrived;
    if (bagsVerified  !== undefined) pickup.checklist.bagsVerified  = bagsVerified;
    if (wasteLoaded   !== undefined) pickup.checklist.wasteLoaded   = wasteLoaded;
    if (receiptIssued !== undefined) pickup.checklist.receiptIssued = receiptIssued;

    if (pickup.status === "assigned") pickup.status = "in_progress";
    await pickup.save();

    req.io.to(pickup.client.toString()).emit("pickup_checklist_update", {
      pickupId: pickup._id,
      checklist: pickup.checklist,
    });

    res.json({ message: "Checklist updated.", checklist: pickup.checklist });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// PUT /api/pickup/:id/complete  (pickup agent marks as done)
const completePickup = async (req, res) => {
  try {
    const pickup = await PickupRequest.findById(req.params.id).populate("client", "name");
    if (!pickup) return res.status(404).json({ message: "Pickup not found." });

    if (
      req.user.role === "pickup" &&
      pickup.pickupAgent?.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({ message: "Not your assigned pickup." });
    }

    pickup.status = "completed";
    pickup.completedAt = new Date();
    pickup.agentNotes = req.body.agentNotes || pickup.agentNotes;
    await pickup.save();

    // Update client bag stats
    await User.findByIdAndUpdate(pickup.client._id, {
      $inc: { totalBagsCollected: pickup.bags },
    });

    // Notify client
    await sendNotification(req.io, {
      userId: pickup.client._id,
      type: "pickup_completed",
      title: "Pickup Completed ✅",
      message: `Your ${pickup.bags}-bag pickup has been completed. Total: ${pickup.price} FCFA.`,
      link: `/pickup/${pickup._id}`,
    });

    res.json({ message: "Pickup marked as completed.", pickup });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// PUT /api/pickup/:id/cancel  (client or admin)
const cancelPickup = async (req, res) => {
  try {
    const pickup = await PickupRequest.findById(req.params.id);
    if (!pickup) return res.status(404).json({ message: "Pickup not found." });

    if (
      req.user.role === "client" &&
      pickup.client.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({ message: "Access denied." });
    }

    if (["completed", "cancelled"].includes(pickup.status)) {
      return res.status(400).json({ message: `Cannot cancel a ${pickup.status} pickup.` });
    }

    pickup.status = "cancelled";
    await pickup.save();

    res.json({ message: "Pickup cancelled.", pickup });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/pickup/price-estimate?bags=5
const getPriceEstimate = (req, res) => {
  const bags = parseInt(req.query.bags) || 1;
  const rate = RATE_PER_BAG();
  res.json({
    bags,
    ratePerBag: rate,
    total: bags * rate,
    currency: "FCFA",
  });
};

module.exports = {
  createRequest,
  getPickups,
  getPickupById,
  assignAgent,
  updateChecklist,
  completePickup,
  cancelPickup,
  getPriceEstimate,
};

const User = require("../models/User.model");
const WasteReport = require("../models/WasteReport.model");
const PickupRequest = require("../models/PickupRequest.model");
const Campaign = require("../models/Campaign.model");
const Community = require("../models/Community.model");

// GET /api/dashboard/admin
const getAdminDashboard = async (req, res) => {
  try {
    const [
      totalUsers,
      totalClients,
      totalAgents,
      totalReports,
      pendingReports,
      collectedReports,
      totalPickups,
      completedPickups,
      pendingPickups,
      activeCampaigns,
      totalCommunities,
      recentReports,
      recentPickups,
    ] = await Promise.all([
      User.countDocuments(),
      User.countDocuments({ role: "client" }),
      User.countDocuments({ role: "pickup" }),
      WasteReport.countDocuments(),
      WasteReport.countDocuments({ status: "pending" }),
      WasteReport.countDocuments({ status: "collected" }),
      PickupRequest.countDocuments(),
      PickupRequest.countDocuments({ status: "completed" }),
      PickupRequest.countDocuments({ status: "pending" }),
      Campaign.countDocuments({ status: "active" }),
      Community.countDocuments({ isActive: true }),
      WasteReport.find().sort({ createdAt: -1 }).limit(5).populate("user", "name"),
      PickupRequest.find().sort({ createdAt: -1 }).limit(5).populate("client", "name").populate("pickupAgent", "name"),
    ]);

    // Revenue from completed pickups
    const revenueResult = await PickupRequest.aggregate([
      { $match: { status: "completed" } },
      { $group: { _id: null, total: { $sum: "$price" } } },
    ]);
    const totalRevenue = revenueResult[0]?.total || 0;

    res.json({
      stats: {
        totalUsers,
        totalClients,
        totalAgents,
        totalReports,
        pendingReports,
        collectedReports,
        totalPickups,
        completedPickups,
        pendingPickups,
        activeCampaigns,
        totalCommunities,
        totalRevenue,
        currency: "FCFA",
      },
      recentReports,
      recentPickups,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/dashboard/client
const getClientDashboard = async (req, res) => {
  try {
    const userId = req.user._id;

    const [
      myPickups,
      completedPickups,
      myReports,
      pendingPickups,
    ] = await Promise.all([
      PickupRequest.countDocuments({ client: userId }),
      PickupRequest.countDocuments({ client: userId, status: "completed" }),
      WasteReport.countDocuments({ user: userId }),
      PickupRequest.find({ client: userId, status: { $in: ["pending", "assigned", "in_progress"] } })
        .populate("pickupAgent", "name phone")
        .sort({ scheduledDate: 1 })
        .limit(5),
    ]);

    const revenueResult = await PickupRequest.aggregate([
      { $match: { client: userId, status: "completed" } },
      { $group: { _id: null, total: { $sum: "$price" } } },
    ]);
    const totalSpent = revenueResult[0]?.total || 0;

    res.json({
      stats: {
        myPickups,
        completedPickups,
        myReports,
        totalSpent,
        totalBagsCollected: req.user.totalBagsCollected || 0,
        currency: "FCFA",
      },
      pendingPickups,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/dashboard/agent
const getAgentDashboard = async (req, res) => {
  try {
    const agentId = req.user._id;

    const [
      assignedPickups,
      completedPickups,
      inProgressPickups,
      todayPickups,
    ] = await Promise.all([
      PickupRequest.countDocuments({ pickupAgent: agentId, status: "assigned" }),
      PickupRequest.countDocuments({ pickupAgent: agentId, status: "completed" }),
      PickupRequest.find({ pickupAgent: agentId, status: "in_progress" })
        .populate("client", "name phone address")
        .limit(5),
      PickupRequest.find({
        pickupAgent: agentId,
        status: { $in: ["assigned", "in_progress"] },
        scheduledDate: {
          $gte: new Date(new Date().setHours(0, 0, 0, 0)),
          $lt:  new Date(new Date().setHours(23, 59, 59, 999)),
        },
      }).populate("client", "name phone address"),
    ]);

    res.json({
      stats: {
        assignedPickups,
        completedPickups,
        inProgressCount: inProgressPickups.length,
        todayCount: todayPickups.length,
      },
      inProgressPickups,
      todayPickups,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getAdminDashboard, getClientDashboard, getAgentDashboard };

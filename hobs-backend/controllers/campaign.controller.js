const Campaign = require("../models/Campaign.model");
const Community = require("../models/Community.model");
const { sendNotification } = require("../utils/helpers");

// POST /api/campaigns  (admin only)
const createCampaign = async (req, res) => {
  try {
    const {
      title, description, communityId, startDate, endDate,
      targetVolunteers, location, wasteTargetKg,
    } = req.body;

    const community = await Community.findById(communityId);
    if (!community) return res.status(404).json({ message: "Community not found." });

    const campaign = await Campaign.create({
      title,
      description,
      community: communityId,
      createdBy: req.user._id,
      startDate,
      endDate,
      targetVolunteers: targetVolunteers || 20,
      location,
      wasteTargetKg,
      status: "upcoming",
    });

    // Update community active campaign count
    await Community.findByIdAndUpdate(communityId, { $inc: { activeCampaigns: 1 } });

    // Notify all community members
    community.members.forEach(async (memberId) => {
      await sendNotification(req.io, {
        userId: memberId,
        type: "campaign_update",
        title: `New Campaign: ${title} 📢`,
        message: `A new community campaign has been launched in ${community.name}. Join as a volunteer!`,
        link: `/campaigns/${campaign._id}`,
      });
    });

    res.status(201).json({ message: "Campaign created.", campaign });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/campaigns
const getCampaigns = async (req, res) => {
  try {
    const { status, community, page = 1, limit = 20 } = req.query;
    const filter = {};
    if (status) filter.status = status;
    if (community) filter.community = community;

    const campaigns = await Campaign.find(filter)
      .populate("community", "name location")
      .populate("createdBy", "name")
      .skip((page - 1) * limit)
      .limit(Number(limit))
      .sort({ createdAt: -1 });

    const total = await Campaign.countDocuments(filter);
    res.json({ campaigns, total, page: Number(page) });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/campaigns/:id
const getCampaignById = async (req, res) => {
  try {
    const campaign = await Campaign.findById(req.params.id)
      .populate("community", "name location")
      .populate("createdBy", "name")
      .populate("volunteers", "name email");

    if (!campaign) return res.status(404).json({ message: "Campaign not found." });
    res.json({ campaign });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST /api/campaigns/:id/join  (any authenticated user)
const joinCampaign = async (req, res) => {
  try {
    const campaign = await Campaign.findById(req.params.id);
    if (!campaign) return res.status(404).json({ message: "Campaign not found." });

    if (campaign.status === "completed" || campaign.status === "cancelled") {
      return res.status(400).json({ message: "This campaign is no longer accepting volunteers." });
    }

    const alreadyJoined = campaign.volunteers.includes(req.user._id);
    if (alreadyJoined) {
      return res.status(400).json({ message: "You have already joined this campaign." });
    }

    campaign.volunteers.push(req.user._id);
    await campaign.save(); // pre-save recalculates progress

    req.io.emit("campaign_update", {
      campaignId: campaign._id,
      volunteers: campaign.volunteers.length,
      progress: campaign.progress,
    });

    res.json({
      message: "Joined campaign successfully.",
      progress: campaign.progress,
      volunteers: campaign.volunteers.length,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// PUT /api/campaigns/:id  (admin only)
const updateCampaign = async (req, res) => {
  try {
    const campaign = await Campaign.findByIdAndUpdate(
      req.params.id,
      { ...req.body },
      { new: true, runValidators: true }
    );
    if (!campaign) return res.status(404).json({ message: "Campaign not found." });

    req.io.emit("campaign_update", { campaignId: campaign._id, status: campaign.status });
    res.json({ message: "Campaign updated.", campaign });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { createCampaign, getCampaigns, getCampaignById, joinCampaign, updateCampaign };

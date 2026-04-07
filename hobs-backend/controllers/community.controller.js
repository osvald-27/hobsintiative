const Community = require("../models/Community.model");
const User = require("../models/User.model");

// POST /api/community  (admin only)
const createCommunity = async (req, res) => {
  try {
    const { name, location, description, ambassadorId } = req.body;

    const existing = await Community.findOne({ name });
    if (existing) return res.status(400).json({ message: "Community already exists." });

    const community = await Community.create({
      name,
      location,
      description,
      ambassador: ambassadorId || null,
    });

    res.status(201).json({ message: "Community created.", community });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/community
const getCommunities = async (req, res) => {
  try {
    const communities = await Community.find({ isActive: true })
      .populate("ambassador", "name email")
      .sort({ name: 1 });

    res.json({ communities });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/community/:id
const getCommunityById = async (req, res) => {
  try {
    const community = await Community.findById(req.params.id)
      .populate("ambassador", "name email phone")
      .populate("members", "name email role");

    if (!community) return res.status(404).json({ message: "Community not found." });
    res.json({ community });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST /api/community/join
const joinCommunity = async (req, res) => {
  try {
    const { communityId } = req.body;
    const community = await Community.findById(communityId);
    if (!community) return res.status(404).json({ message: "Community not found." });

    const alreadyMember = community.members.includes(req.user._id);
    if (alreadyMember) {
      return res.status(400).json({ message: "You are already a member of this community." });
    }

    community.members.push(req.user._id);
    await community.save();

    await User.findByIdAndUpdate(req.user._id, { community: communityId });

    res.json({ message: `Joined community: ${community.name}`, community });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST /api/community/leave
const leaveCommunity = async (req, res) => {
  try {
    const { communityId } = req.body;
    const community = await Community.findById(communityId);
    if (!community) return res.status(404).json({ message: "Community not found." });

    community.members = community.members.filter(
      (m) => m.toString() !== req.user._id.toString()
    );
    await community.save();

    await User.findByIdAndUpdate(req.user._id, { community: null });

    res.json({ message: `Left community: ${community.name}` });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { createCommunity, getCommunities, getCommunityById, joinCommunity, leaveCommunity };

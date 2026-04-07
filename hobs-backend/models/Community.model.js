const mongoose = require("mongoose");

const CommunitySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Community name is required"],
      trim: true,
      unique: true,
    },
    location: {
      type: String,
      required: [true, "Location is required"],
    },
    description: String,
    ambassador: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    members: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],
    totalWasteCollected: {
      type: Number,
      default: 0, // in KG
    },
    activeCampaigns: {
      type: Number,
      default: 0,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

CommunitySchema.virtual("memberCount").get(function () {
  return this.members.length;
});

module.exports = mongoose.model("Community", CommunitySchema);

const mongoose = require("mongoose");

const CampaignSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Campaign title is required"],
      trim: true,
    },
    description: {
      type: String,
      required: true,
    },
    community: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Community",
      required: true,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    volunteers: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],
    targetVolunteers: {
      type: Number,
      default: 20,
    },
    progress: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },
    startDate: Date,
    endDate: Date,
    status: {
      type: String,
      enum: ["upcoming", "active", "completed", "cancelled"],
      default: "upcoming",
    },
    coverImage: String,
    location: String,
    wasteTargetKg: Number,
    wasteCollectedKg: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

// Auto-calculate progress based on volunteers
CampaignSchema.pre("save", function (next) {
  if (this.targetVolunteers > 0) {
    this.progress = Math.min(
      100,
      Math.round((this.volunteers.length / this.targetVolunteers) * 100)
    );
  }
  next();
});

module.exports = mongoose.model("Campaign", CampaignSchema);

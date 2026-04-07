const mongoose = require("mongoose");

const WasteReportSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    images: [
      {
        url: String,
        publicId: String,
      },
    ],
    location: {
      type: String,
      required: [true, "Location is required"],
    },
    coordinates: {
      lat: Number,
      lng: Number,
    },
    description: {
      type: String,
      required: [true, "Description is required"],
    },
    wasteType: {
      type: String,
      enum: ["household", "industrial", "medical", "electronic", "organic", "other"],
      default: "household",
    },
    severity: {
      type: String,
      enum: ["low", "medium", "high", "emergency"],
      default: "medium",
    },
    status: {
      type: String,
      enum: ["pending", "confirmed", "assigned", "collected", "rejected"],
      default: "pending",
    },
    community: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Community",
    },
    confirmedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    confirmedAt: Date,
    collectedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    collectedAt: Date,
    adminNotes: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("WasteReport", WasteReportSchema);

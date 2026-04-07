const mongoose = require("mongoose");

const NotificationSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    type: {
      type: String,
      enum: [
        "pickup_assigned",
        "pickup_completed",
        "waste_confirmed",
        "waste_collected",
        "campaign_update",
        "emergency",
        "system",
        "payment",
      ],
      default: "system",
    },
    title: {
      type: String,
      required: true,
    },
    message: {
      type: String,
      required: true,
    },
    read: {
      type: Boolean,
      default: false,
    },
    link: String, // deep link reference e.g. "/pickup/abc123"
    metadata: mongoose.Schema.Types.Mixed, // extra context
  },
  { timestamps: true }
);

module.exports = mongoose.model("Notification", NotificationSchema);

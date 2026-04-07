const mongoose = require("mongoose");

const EmergencyCallSchema = new mongoose.Schema(
  {
    caller: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    callerName: String,
    callerPhone: String,
    location: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    severity: {
      type: String,
      enum: ["high", "critical"],
      default: "high",
    },
    status: {
      type: String,
      enum: ["open", "acknowledged", "dispatched", "resolved"],
      default: "open",
    },
    assignedTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    resolvedAt: Date,
    adminNotes: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("EmergencyCall", EmergencyCallSchema);

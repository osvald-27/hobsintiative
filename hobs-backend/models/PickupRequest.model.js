const mongoose = require("mongoose");

const PickupRequestSchema = new mongoose.Schema(
  {
    client: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    wasteType: {
      type: String,
      enum: ["household", "industrial", "medical", "electronic", "organic", "mixed"],
      default: "household",
    },
    bags: {
      type: Number,
      required: [true, "Number of bags is required"],
      min: 1,
    },
    price: {
      type: Number,
      required: true,
    },
    address: {
      type: String,
      required: [true, "Pickup address is required"],
    },
    coordinates: {
      lat: Number,
      lng: Number,
    },
    scheduledDate: {
      type: Date,
      required: [true, "Scheduled date is required"],
    },
    scheduledTime: String, // e.g. "09:00 AM"
    status: {
      type: String,
      enum: ["pending", "confirmed", "assigned", "in_progress", "completed", "cancelled"],
      default: "pending",
    },
    pickupAgent: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    assignedAt: Date,
    completedAt: Date,
    checklist: {
      arrived:        { type: Boolean, default: false },
      bagsVerified:   { type: Boolean, default: false },
      wasteLoaded:    { type: Boolean, default: false },
      receiptIssued:  { type: Boolean, default: false },
    },
    clientNotes: String,
    agentNotes: String,
    paymentStatus: {
      type: String,
      enum: ["unpaid", "pending", "paid"],
      default: "unpaid",
    },
    community: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Community",
    },
  },
  { timestamps: true }
);

// Auto-calculate price before save
PickupRequestSchema.pre("save", function (next) {
  if (this.isModified("bags")) {
    const ratePerBag = parseInt(process.env.RATE_PER_BAG) || 500;
    this.price = this.bags * ratePerBag;
  }
  next();
});

module.exports = mongoose.model("PickupRequest", PickupRequestSchema);

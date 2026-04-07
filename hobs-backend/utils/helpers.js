const Notification = require("../models/Notification.model");

/**
 * Create and emit a notification
 * @param {Object} io - Socket.io instance
 * @param {Object} params
 */
const sendNotification = async (io, { userId, type, title, message, link, metadata }) => {
  try {
    const notification = await Notification.create({
      user: userId,
      type,
      title,
      message,
      link,
      metadata,
    });

    // Emit to user's personal socket room
    if (io) {
      io.to(userId.toString()).emit("notification", {
        id: notification._id,
        type,
        title,
        message,
        link,
        createdAt: notification.createdAt,
      });
    }

    return notification;
  } catch (err) {
    console.error("Notification error:", err.message);
  }
};

/**
 * Generate a JWT token
 */
const generateToken = (id) => {
  return require("jsonwebtoken").sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "7d",
  });
};

module.exports = { sendNotification, generateToken };

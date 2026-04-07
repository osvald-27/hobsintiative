require("dotenv").config();
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");
const connectDB = require("./config/db");

// ─── App Setup ────────────────────────────────────────
const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: process.env.CLIENT_URL || "*",
    methods: ["GET", "POST", "PUT", "DELETE"],
  },
});

// ─── Connect Database ─────────────────────────────────
connectDB();

// ─── Middleware ───────────────────────────────────────
app.use(cors({ origin: process.env.CLIENT_URL || "*", credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Attach io to request so controllers can emit events
app.use((req, _res, next) => {
  req.io = io;
  next();
});

// ─── Routes ───────────────────────────────────────────
app.use("/api/auth",          require("./routes/auth.routes"));
app.use("/api/waste",         require("./routes/waste.routes"));
app.use("/api/pickup",        require("./routes/pickup.routes"));
app.use("/api/community",     require("./routes/community.routes"));
app.use("/api/campaigns",     require("./routes/campaign.routes"));
app.use("/api/notifications", require("./routes/notification.routes"));
app.use("/api/dashboard",     require("./routes/dashboard.routes"));
app.use("/api/emergency",     require("./routes/emergency.routes"));

// ─── Health Check ─────────────────────────────────────
app.get("/", (_req, res) => res.json({ status: "HOBS API is running 🟢" }));

// ─── 404 Handler ─────────────────────────────────────
app.use((_req, res) => res.status(404).json({ message: "Route not found" }));

// ─── Global Error Handler ─────────────────────────────
app.use((err, _req, res, _next) => {
  console.error("Server Error:", err.stack);
  res.status(err.status || 500).json({
    message: err.message || "Internal Server Error",
  });
});

// ─── Socket.io Connection ─────────────────────────────
io.on("connection", (socket) => {
  console.log(`🔌 Client connected: ${socket.id}`);

  // Join user's personal room for targeted notifications
  socket.on("join", (userId) => {
    socket.join(userId);
    console.log(`User ${userId} joined their room`);
  });

  socket.on("disconnect", () => {
    console.log(`❌ Client disconnected: ${socket.id}`);
  });
});

// ─── Start Server ─────────────────────────────────────
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`🚀 HOBS Server running on port ${PORT}`);
});

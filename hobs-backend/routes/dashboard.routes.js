const router = require("express").Router();
const {
  getAdminDashboard, getClientDashboard, getAgentDashboard,
} = require("../controllers/dashboard.controller");
const { verifyToken, checkRole } = require("../middleware/auth.middleware");

router.get("/admin",  verifyToken, checkRole("admin"),  getAdminDashboard);
router.get("/client", verifyToken, checkRole("client"), getClientDashboard);
router.get("/agent",  verifyToken, checkRole("pickup"), getAgentDashboard);

module.exports = router;

const router = require("express").Router();
const {
  createEmergency, getEmergencies,
  acknowledgeEmergency, resolveEmergency,
} = require("../controllers/emergency.controller");
const { verifyToken, checkRole } = require("../middleware/auth.middleware");

// Public-ish: allows authenticated users (and optionally unauthenticated with optional middleware)
router.post("/",              verifyToken, createEmergency);
router.get("/",               verifyToken, checkRole("admin"), getEmergencies);
router.put("/:id/acknowledge",verifyToken, checkRole("admin"), acknowledgeEmergency);
router.put("/:id/resolve",    verifyToken, checkRole("admin"), resolveEmergency);

module.exports = router;

const router = require("express").Router();
const {
  createRequest, getPickups, getPickupById,
  assignAgent, updateChecklist, completePickup,
  cancelPickup, getPriceEstimate,
} = require("../controllers/pickup.controller");
const { verifyToken, checkRole } = require("../middleware/auth.middleware");

router.get("/price-estimate",    verifyToken, getPriceEstimate);
router.post("/request",          verifyToken, checkRole("client"), createRequest);
router.get("/",                  verifyToken, getPickups);
router.get("/:id",               verifyToken, getPickupById);
router.put("/:id/assign",        verifyToken, checkRole("admin"), assignAgent);
router.put("/:id/checklist",     verifyToken, checkRole("pickup"), updateChecklist);
router.put("/:id/complete",      verifyToken, checkRole("pickup", "admin"), completePickup);
router.put("/:id/cancel",        verifyToken, checkRole("client", "admin"), cancelPickup);

module.exports = router;

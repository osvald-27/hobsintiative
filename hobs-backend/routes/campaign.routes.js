const router = require("express").Router();
const {
  createCampaign, getCampaigns, getCampaignById,
  joinCampaign, updateCampaign,
} = require("../controllers/campaign.controller");
const { verifyToken, checkRole } = require("../middleware/auth.middleware");

router.post("/",          verifyToken, checkRole("admin"), createCampaign);
router.get("/",           verifyToken, getCampaigns);
router.get("/:id",        verifyToken, getCampaignById);
router.post("/:id/join",  verifyToken, joinCampaign);
router.put("/:id",        verifyToken, checkRole("admin"), updateCampaign);

module.exports = router;

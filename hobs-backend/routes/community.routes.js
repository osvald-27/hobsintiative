const router = require("express").Router();
const {
  createCommunity, getCommunities, getCommunityById,
  joinCommunity, leaveCommunity,
} = require("../controllers/community.controller");
const { verifyToken, checkRole } = require("../middleware/auth.middleware");

router.post("/",        verifyToken, checkRole("admin"), createCommunity);
router.get("/",         verifyToken, getCommunities);
router.get("/:id",      verifyToken, getCommunityById);
router.post("/join",    verifyToken, joinCommunity);
router.post("/leave",   verifyToken, leaveCommunity);

module.exports = router;

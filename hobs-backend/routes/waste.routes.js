const router = require("express").Router();
const {
  createReport, getReports, getReportById,
  confirmReport, collectReport, rejectReport,
} = require("../controllers/waste.controller");
const { verifyToken, checkRole } = require("../middleware/auth.middleware");
const { upload } = require("../config/cloudinary");

router.post("/report",           verifyToken, upload.array("images", 5), createReport);
router.get("/",                  verifyToken, getReports);
router.get("/:id",               verifyToken, getReportById);
router.put("/:id/confirm",       verifyToken, checkRole("admin"), confirmReport);
router.put("/:id/collect",       verifyToken, checkRole("admin", "pickup"), collectReport);
router.put("/:id/reject",        verifyToken, checkRole("admin"), rejectReport);

module.exports = router;

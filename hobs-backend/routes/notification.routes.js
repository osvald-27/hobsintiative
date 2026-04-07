const router = require("express").Router();
const {
  getNotifications, markAllRead, markOneRead, deleteNotification,
} = require("../controllers/notification.controller");
const { verifyToken } = require("../middleware/auth.middleware");

router.get("/",           verifyToken, getNotifications);
router.put("/read",       verifyToken, markAllRead);
router.put("/:id/read",   verifyToken, markOneRead);
router.delete("/:id",     verifyToken, deleteNotification);

module.exports = router;

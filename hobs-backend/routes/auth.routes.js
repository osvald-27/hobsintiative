const router = require("express").Router();
const { register, login, getMe, updateMe, getAllUsers, toggleUserActive } = require("../controllers/auth.controller");
const { verifyToken, checkRole } = require("../middleware/auth.middleware");

router.post("/register", register);
router.post("/login",    login);
router.get("/me",        verifyToken, getMe);
router.put("/me",        verifyToken, updateMe);
router.get("/users",     verifyToken, checkRole("admin"), getAllUsers);
router.put("/users/:id/toggle", verifyToken, checkRole("admin"), toggleUserActive);

module.exports = router;

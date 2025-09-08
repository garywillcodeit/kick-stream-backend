const loginValidator = require("../middlewares/auth/login.validator");
const logoutController = require("../controllers/auth/logout_user.controller");
const adminLoginController = require("../controllers/auth/admin_login.controller");
const getLoggedAdmin = require("../controllers/auth/get_logged_admin.controller");
const { adminLimiter, loginLimiter } = require("../middlewares/rate_limiter");

const router = require("express").Router();

router.get("/", adminLimiter, getLoggedAdmin);

router.post("/login", loginLimiter, loginValidator, adminLoginController);
router.get("/logout", logoutController);

module.exports = router;

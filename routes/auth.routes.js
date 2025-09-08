const loginController = require("../controllers/auth/login.controller");
const signUpController = require("../controllers/auth/signup.controller");
const signUpValidator = require("../middlewares/auth/signup.validator");
const loginValidator = require("../middlewares/auth/login.validator");
const logoutUserController = require("../controllers/auth/logout_user.controller");
const {
  loginLimiter,
  navLimiter,
  signupLimiter,
} = require("../middlewares/rate_limiter");
const resetPasswordReqCtrl = require("../controllers/ticket/reset_password.controller");
const resetPasswordReqValidator = require("../middlewares/validators/user/reset_password_validator");
const resetPasswordConfValidator = require("../middlewares/validators/user/reset_password_confirm.validator");
const resetPasswordCtrl = require("../controllers/auth/reset_password.controller");
const logoutUserFromAllDevices = require("../controllers/auth/logout_user_from_all.controller");

const router = require("express").Router();

router.post("/signup", signupLimiter, signUpValidator, signUpController);
router.post("/login", loginLimiter, loginValidator, loginController);
router.get("/logout", navLimiter, logoutUserController);
router.get("/logout/all", navLimiter, logoutUserFromAllDevices);

//UNLOGGED PASSWORD RESET
router.post(
  "/reset-password-req",
  navLimiter,
  resetPasswordReqValidator,
  resetPasswordReqCtrl
);

router.post(
  "/reset-password-confirm/:ticketId",
  navLimiter,
  resetPasswordConfValidator,
  resetPasswordCtrl
);

module.exports = router;

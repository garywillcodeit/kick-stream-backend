const router = require("express").Router();
const updateUserController = require("../controllers/user/update_user.controller");
const updatePasswordValidator = require("../middlewares/validators/user/update_password.validator");
const updateUsernameValidator = require("../middlewares/validators/user/update_username.validator");
const checkPassword = require("../middlewares/validators/user/check_password.validator");
const updateEmailValidator = require("../middlewares/validators/user/update_email.validator");
const updateUserEmailCtrl = require("../controllers/user/update_user_email.controller");
const updateUserPasswordCtrl = require("../controllers/user/update_user_password.controller");
const deleteUserController = require("../controllers/user/delete_user.controller");
const emailUpdateCodeValidator = require("../middlewares/validators/email_update_code.validator");
const sendPasswordValidationCode = require("../controllers/ticket/send_password_validation_code");
const sendEmailValidationCode = require("../controllers/ticket/send_email_validation_code");
const passwordUpdateCodeValidator = require("../middlewares/validators/password_update_code.validator");
const getAllUserData = require("../controllers/user/get_all_user_data.controller");
const sendDeleteAccountCode = require("../controllers/ticket/send_delete_account_code");
const deleteAccountCodeValidator = require("../middlewares/validators/delete_account_code.validator");
const createFollowCtrl = require("../controllers/follow/create_follow.controllers");
const updateUserValidator = require("../middlewares/validators/user/update_user.validator");
const checkAvailableUsername = require("../controllers/fisrt_log/check_available_username.controller");
const getFirstLogCategories = require("../controllers/fisrt_log/get_categories.controller");
const firstLoginCatValidator = require("../middlewares/validators/first_loggin/first_login_categories.validator");
const setFirstLoginCats = require("../controllers/user/set_first_login_categories.controller");
const abortFirstSettings = require("../controllers/user/abort_first_settings.controller");
const getContentDataCtrl = require("../controllers/content/get_content_data.controller");
const updateContentValidator = require("../middlewares/validators/content/update_content.validator");
const updateContentDataCtrl = require("../controllers/content/update_content_data.controller");

router.get("/", getAllUserData);

router.post("/follow/:username", createFollowCtrl);

router.post("/username", checkAvailableUsername); // REVOIR METHODE
router.put("/username", updateUsernameValidator, updateUserController);
router.post(
  "/request-email-update",
  checkPassword,
  updateEmailValidator,
  sendEmailValidationCode
);

router.post(
  "/validation-email-update",
  emailUpdateCodeValidator,
  updateUserEmailCtrl
);

router.post(
  "/request-password-update",
  checkPassword,
  updatePasswordValidator,
  sendPasswordValidationCode
);

router.post(
  "/validation-password-update",
  passwordUpdateCodeValidator,
  updateUserPasswordCtrl
);
router.put("/", updateUserValidator, updateUserController);
router.post("/request-delete-account", checkPassword, sendDeleteAccountCode);
router.post(
  "/confirm-delete-account",
  deleteAccountCodeValidator,
  deleteUserController
);

router.get("/first-login/categories", getFirstLogCategories);
router.post(
  "/first-login/categories",
  firstLoginCatValidator,
  setFirstLoginCats
);
router.get("/first-login/abort", abortFirstSettings);

module.exports = router;

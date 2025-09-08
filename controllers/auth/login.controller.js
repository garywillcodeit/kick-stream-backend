const User = require("../../models/user.model");
const {
  getUserAvatarUrl,
} = require("../../services/aws/get_avatar_signed_url.service");
const accountVerificationEmailSender = require("../../services/mail/account_verification.email");
const loginEmailSender = require("../../services/mail/login.email_sender");
const checkUserUploadLimit = require("../../services/user/check_user_upload_limit.service");
const unloggedToLoggedUser = require("../../services/user/unlogged_to_logged_user.service");
const {
  cookieOptions,
  clearCookOpts,
} = require("../../utils/data/cookie_options");
const cleanUserData = require("../../utils/features/clean_user_data");
const responseManager = require("../../utils/features/response_manager");
let userData = { isLogged: false };

const loginController = async (req, res) => {
  const { email, password } = req.body;
  try {
    let user = await User.findUserByCredentials(email, password);

    const authToken = await user.generateAndSaveToken();

    user = user.toObject();

    req.userId = user._id.toString();

    if (user.verifiedAccount) {
      const [isUploadLimitReached] = await Promise.all([
        checkUserUploadLimit(req.userId),
        await unloggedToLoggedUser(req),
      ]);

      user.avatarUrls = getUserAvatarUrl(user);
      user = cleanUserData(user);

      userData = {
        ...user,
        isLogged: true,
        password: "",
        isUploadLimitReached,
      };

      if (user.notifications.login) {
        await loginEmailSender(user, req);
      }

      res.cookie("session_token", authToken, cookieOptions(7));
      res.clearCookie("nav_token", clearCookOpts);
    } else {
      await accountVerificationEmailSender(user);
    }

    res.status(200).json({ userData });
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = loginController;

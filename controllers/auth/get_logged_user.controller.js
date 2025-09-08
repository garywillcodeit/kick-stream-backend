const { isValidObjectId } = require("mongoose");
const getUserData = require("../../services/user/get_user_data.service");
const { decryptData } = require("../../utils/encryption/encryption");
const { clearCookOpts } = require("../../utils/data/cookie_options");
const checkAccountStatus = require("../../utils/throw_suspended_account");
const responseManager = require("../../utils/features/response_manager");
const UnloggedInError = require("../../errors/unlogged_in.error");
const {
  getUserAvatarUrl,
} = require("../../services/aws/get_avatar_signed_url.service");
const cleanUserData = require("../../utils/features/clean_user_data");
const commentLimiterService = require("../../services/interaction/comment_limiter.service");

const getLoggedUserData = async (req, res) => {
  const { session_token, nav_token } = req.cookies;

  try {
    if (!session_token && !nav_token) {
      throw new UnloggedInError();
    }

    if (nav_token) {
      throw new UnloggedInError();
    }

    const userId = decryptData(session_token);

    if (!isValidObjectId(userId)) {
      throw new UnloggedInError();
    }

    let user = await getUserData({ _id: userId });

    if (!user) {
      throw new UnloggedInError();
    }

    checkAccountStatus(user);

    const avatarUrls = getUserAvatarUrl(user);

    const [isCommentLimited, isCommentSpammer] = await commentLimiterService(
      userId
    );

    user = cleanUserData(user);

    res.status(200).json({
      ...user,
      isCommentLimited,
      isCommentSpammer,
      avatarUrls,
      isLogged: true,
    });
  } catch (error) {
    res.clearCookie("session_token", clearCookOpts);
    responseManager(req, res, error);
  }
};

module.exports = getLoggedUserData;

const { getUserAvatarUrl } = require("../aws/get_avatar_signed_url.service");
const commentLimiterService = require("../interaction/comment_limiter.service");
const cleanUserData = require("../../utils/features/clean_user_data");
const User = require("../../models/user.model");
const throwSuspendedAccount = require("../../utils/throw_suspended_account");
const checkUserUploadLimit = require("./check_user_upload_limit.service");

const getLoggedUserDataService = async (cookies, res) => {
  const { session_token } = cookies;
  let unloggedState = { isLogged: false };
  let user;

  if (session_token) {
    try {
      user = await User.verifyToken(session_token);
    } catch (error) {
      res.clearCookie("session_token", clearCookOpts);
      setNavCookie(res, req);
    }

    if (!user) {
      return unloggedState;
    }

    throwSuspendedAccount(user);

    const userId = user._id.toString();
    const avatarUrls = getUserAvatarUrl(user);

    const [commentLimit, isUploadLimitReached] = await Promise.all([
      commentLimiterService(userId),
      checkUserUploadLimit(userId),
    ]);

    return {
      ...cleanUserData(user.toObject()),
      isCommentLimited: commentLimit[0],
      isCommentSpammer: commentLimit[1],
      isUploadLimitReached,
      avatarUrls,
      isLogged: true,
    };
  } else {
    return unloggedState;
  }
};

module.exports = getLoggedUserDataService;

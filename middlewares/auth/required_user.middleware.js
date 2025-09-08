const setNavCookie = require("../../utils/features/set_nav_cookie");
const { clearCookOpts } = require("../../utils/data/cookie_options");
const clearUserCookies = require("../../utils/features/clear_user_cookies");
const User = require("../../models/user.model");

const requiredUser = async (req, res, next) => {
  let { session_token, nav_token } = req.cookies;
  let user;

  if (session_token) {
    try {
      user = await User.verifyToken(session_token);
    } catch (error) {
      res.clearCookie("session_token", clearCookOpts);
      setNavCookie(res, req);
    }

    if (user?.isPermanentlySuspended || user?.isTemporarySuspende) {
      clearUserCookies(res);
      setNavCookie(res, req);
    } else if (user) {
      req.userId = user._id.toString();
      req.userData = user.toObject();
    }
  } else if (!nav_token) {
    setNavCookie(res, req);
  } else {
    req.unloggedUserId = nav_token;
  }

  next();
};

module.exports = requiredUser;

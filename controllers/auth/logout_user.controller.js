const Error401 = require("../../errors/error_401.error");
const User = require("../../models/user.model");
const { clearCookOpts } = require("../../utils/data/cookie_options");
const responseManager = require("../../utils/features/response_manager");

const logoutController = async (req, res) => {
  const { session_token } = req.cookies;

  try {
    if (!session_token) {
      throw new Error401("You are not logged in.");
    }

    let user = await User.verifyToken(session_token);

    if (!user) {
      throw new Error401("You are not logged in.");
    }

    user.authTokens = user.authTokens.filter(
      (e) => e.authToken !== session_token
    );

    await user.save();

    res.clearCookie("session_token", clearCookOpts);
    res.clearCookie("verified_age", clearCookOpts);

    res.status(200).json({ msg: "You have been succesfully unlogged!" });
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = logoutController;

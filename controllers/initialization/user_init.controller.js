const State = require("../../models/state.model");
const getLoggedUserDataService = require("../../services/user/get_logged_user.service");
const { clearCookOpts } = require("../../utils/data/cookie_options");
const responseManager = require("../../utils/features/response_manager");

const userInitController = async (req, res) => {
  try {
    const [user, state] = await Promise.all([
      getLoggedUserDataService(req.cookies, res),
      State.findById(process.env.MEDIA_UPLOAD_STATE_ID),
    ]);

    res.status(200).json({
      user,
      isUploadAllowed: state.isActive,
    });
  } catch (error) {
    res.clearCookie("session_token", clearCookOpts);
    responseManager(req, res, error);
  }
};

module.exports = userInitController;

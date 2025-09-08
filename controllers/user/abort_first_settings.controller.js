const Error401 = require("../../errors/error_401.error");
const User = require("../../models/user.model");
const responseManager = require("../../utils/features/response_manager");

const abortFirstSettings = async (req, res) => {
  const { userId } = req;
  try {
    if (!req.userData.isFirstLogin) {
      throw new Error401("This route cannot be used anymore.");
    }

    await User.findByIdAndUpdate(userId, { isFirstLogin: false });

    res.sendStatus(200);
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = abortFirstSettings;

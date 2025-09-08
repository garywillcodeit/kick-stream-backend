const User = require("../../models/user.model");
const responseManager = require("../../utils/features/response_manager");

const setFirstUsernameCtrl = async (req, res) => {
  const { username } = req.body;
  const { userId } = req;
  try {
    await User.updateOne(
      { _id: userId },
      { username, lastUsernameUpdate: Date.now() }
    );

    res.sendStatus(200);
  } catch (error) {
    if (error?.code === 11000) {
      error.message = "This username is not available.";
    }
    responseManager(req, res, error);
  }
};

module.exports = setFirstUsernameCtrl;

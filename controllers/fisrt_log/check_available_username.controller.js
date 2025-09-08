const User = require("../../models/user.model");
const responseManager = require("../../utils/features/response_manager");

const checkAvailableUsername = async (req, res) => {
  const { newUsername } = req.body;
  let isUsernameAvailable = true;

  try {
    const user = await User.exists({ username: newUsername.trim() });

    if (user) {
      isUsernameAvailable = false;
    }
    res.status(200).json({ isUsernameAvailable });
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = checkAvailableUsername;

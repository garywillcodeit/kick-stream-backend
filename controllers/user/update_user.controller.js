const User = require("../../models/user.model");
const responseManager = require("../../utils/features/response_manager");

const updateUserController = async (req, res) => {
  const { userId, body, resMsg, updateType } = req;

  try {
    const userData = await User.findByIdAndUpdate(
      userId,
      { ...body, isFirstLogin: false },
      {
        new: true,
        select: "-_id username lastUsernameUpdate",
      }
    );

    const response = { msg: resMsg };

    if (updateType === "username") {
      response.userData = userData;
    }

    res.status(200).json(response);
  } catch (error) {
    if (updateType === "username" && error?.code === 11000) {
      error.message = "This username is not available.";
    }
    responseManager(req, res, error);
  }
};

module.exports = updateUserController;

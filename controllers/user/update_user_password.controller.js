const User = require("../../models/user.model");
const confirmResetPasswordEmail = require("../../services/mail/reset_password_confirm.email");
const responseManager = require("../../utils/features/response_manager");

const updateUserPasswordCtrl = async (req, res) => {
  const { userId, body, userData } = req;

  try {
    await User.updateOne({ _id: userId }, body);

    await confirmResetPasswordEmail(userData);

    res.status(200).json({
      msg: "Your password has been successfully updated!",
    });
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = updateUserPasswordCtrl;

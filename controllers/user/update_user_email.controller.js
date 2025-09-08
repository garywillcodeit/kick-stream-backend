const User = require("../../models/user.model");
const confirmUpdateEmailSenderEmail = require("../../services/mail/update_user_email_confirm.email");
const responseManager = require("../../utils/features/response_manager");

const updateUserEmailCtrl = async (req, res) => {
  const { userId, body } = req;

  try {
    const user = await User.findOneAndUpdate({ _id: userId }, body, {
      new: true,
    })
      .select("-_id email username lastEmailUpdate")
      .lean();

    await confirmUpdateEmailSenderEmail(user);

    res.status(200).json({
      msg: "Your email address has been updated.",
      userData: {
        ...user,
        newEmail: "",
        password: "",
        lastEmailUpdate: user.lastEmailUpdate,
      },
    });
  } catch (error) {
    if (error?.code === 11000) {
      error.message = "This email is already associated with an account.";
    }
    responseManager(req, res, error);
  }
};

module.exports = updateUserEmailCtrl;

const Ticket = require("../../models/ticket.model");
const User = require("../../models/user.model");
const resetPasswordEmail = require("../../services/mail/reset_password_request.email");
const responseManager = require("../../utils/features/response_manager");

const resetPasswordReqCtrl = async (req, res) => {
  const { email } = req.body;

  try {
    const user = await User.findOne({ email });

    if (user) {
      const ticket = await Ticket.create({
        userId: user._id.toString(),
        type: "password-reset",
      });

      const url =
        process.env.FRONTEND_URL + "/reset-password/" + ticket._id.toString();

      const data = {
        email,
        username: user.username,
        url,
      };

      await resetPasswordEmail(data);
    }

    res.status(200).json({
      msg: "A password reset has been requested for your account. Please, check your email box.",
    });
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = resetPasswordReqCtrl;

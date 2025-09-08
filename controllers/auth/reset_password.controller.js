const Ticket = require("../../models/ticket.model");
const User = require("../../models/user.model");
const confirmResetPasswordEmail = require("../../services/mail/reset_password_confirm.email");
const responseManager = require("../../utils/features/response_manager");

const resetPasswordCtrl = async (req, res) => {
  const { body } = req;
  const { ticketId } = req.params;

  try {
    const ticket = await Ticket.findById(ticketId);

    if (ticket) {
      const user = await User.findByIdAndUpdate(ticket.userId, body);

      await Ticket.deleteOne({ _id: ticket._id.toString() });
      await confirmResetPasswordEmail(user);
    }

    res.status(200).json({ msg: "Your password has been successfully reset!" });
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = resetPasswordCtrl;

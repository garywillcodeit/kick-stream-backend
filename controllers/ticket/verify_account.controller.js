const { isValidObjectId } = require("mongoose");
const Ticket = require("../../models/ticket.model");
const User = require("../../models/user.model");
const responseManager = require("../../utils/features/response_manager");
const Error404 = require("../../errors/error_404.error");

const verifyAccountCtrl = async (req, res) => {
  const { ticket: id } = req.query;

  try {
    if (!id || !isValidObjectId(id))
      throw new Error404("This ticket does not exist. Please, try again.");

    const ticket = await Ticket.findByIdAndDelete(id);

    if (!ticket)
      throw new Error404("This ticket does not exist. Please, try again.");

    await User.findByIdAndUpdate(ticket.userId.toString(), {
      verifiedAccount: true,
    });

    res
      .status(200)
      .json({ msg: `Your account has been successfully validated!` });
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = verifyAccountCtrl;

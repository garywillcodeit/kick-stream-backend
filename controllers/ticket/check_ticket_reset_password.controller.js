const { isValidObjectId } = require("mongoose");
const Error404 = require("../../errors/error_404.error");
const Ticket = require("../../models/ticket.model");
const responseManager = require("../../utils/features/response_manager");

const checkTicketCtrl = async (req, res) => {
  const { ticketId } = req.query;

  try {
    if (!ticketId || !isValidObjectId(ticketId))
      throw new Error404("This ticket does not exist.");

    const ticket = await Ticket.findById(ticketId);

    if (!ticket) throw new Error404("This ticket does not exist.");

    res.sendStatus(200);
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = checkTicketCtrl;

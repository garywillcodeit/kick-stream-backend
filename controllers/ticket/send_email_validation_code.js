const Ticket = require("../../models/ticket.model");
const emailUpdateCodeSender = require("../../services/mail/email_update_code_sender.email");
const generateCode = require("../../utils/features/code_generator");
const responseManager = require("../../utils/features/response_manager");

const sendEmailValidationCode = async (req, res) => {
  const { userId, userData } = req;
  const { newEmail } = req.body;
  try {
    let code = generateCode(8);

    await Ticket.create({ userId, type: "email-update", code, newEmail });

    await emailUpdateCodeSender(userData, code);

    res.sendStatus(200);
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = sendEmailValidationCode;

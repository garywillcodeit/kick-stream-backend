const Ticket = require("../../models/ticket.model");
const passwordUpdateCodeSender = require("../../services/mail/password_update_code_sender.email");
const generateCode = require("../../utils/features/code_generator");
const responseManager = require("../../utils/features/response_manager");

const sendPasswordValidationCode = async (req, res) => {
  const { userId, userData } = req;
  const { newPassword } = req.body;
  try {
    let code = generateCode(8);

    await Ticket.create({
      userId,
      type: "password-update",
      code,
      newPassword,
    });

    await passwordUpdateCodeSender(userData, code);

    res.sendStatus(200);
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = sendPasswordValidationCode;

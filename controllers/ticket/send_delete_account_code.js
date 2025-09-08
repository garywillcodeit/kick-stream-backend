const Ticket = require("../../models/ticket.model");
const deleteAccountVerificationCode = require("../../services/mail/delete_account_verification_code.email");
const generateCode = require("../../utils/features/code_generator");
const responseManager = require("../../utils/features/response_manager");

const sendDeleteAccountCode = async (req, res) => {
  const { userId, userData } = req;

  try {
    let code = generateCode(8);

    await Ticket.create({ userId, type: "delete-account", code });

    await deleteAccountVerificationCode(userData, code);

    res.sendStatus(200);
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = sendDeleteAccountCode;

const Ticket = require("../../models/ticket.model");
const { authCharsForValidationCode } = require("../../utils/data/characters");
const { hashData } = require("../../utils/encryption/hashing");
const responseManager = require("../../utils/features/response_manager");

const emailUpdateCodeValidator = async (req, res, next) => {
  const { userData, userId } = req;
  const { validationCode: code } = req.body;

  try {
    if (code.length !== 8) {
      throw new Error("This code is incorrect.");
    }

    for (let e in code) {
      if (!authCharsForValidationCode.includes(e)) {
        throw new Error("This code is incorrect");
      }
    }

    const ticket = await Ticket.findOne({ userId, type: "email-update" })
      .sort({
        createdAt: -1,
      })
      .lean();

    if (!ticket) {
      throw new Error(
        "This code is no longer valid or the request associated with it has expired."
      );
    }

    if (ticket.code !== code) {
      throw new Error("This code is incorrect.");
    }

    let delay = 1000 * 60 * 10;

    if (ticket.createdAt.getTime() + delay < Date.now()) {
      await Ticket.deleteMany({ userId, type: "email-update" });
      throw new Error(
        "This code is no longer valid or the request associated with it has expired."
      );
    }

    const previousEmail = await hashData(userData.email);

    await Ticket.deleteMany({ userId, type: "email-update" });

    req.body = {
      email: ticket.newEmail,
      lastEmailUpdate: Date.now(),
      previousEmail,
    };

    next();
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = emailUpdateCodeValidator;

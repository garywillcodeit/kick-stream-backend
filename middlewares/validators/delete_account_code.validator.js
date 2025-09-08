const Ticket = require("../../models/ticket.model");
const { authCharsForValidationCode } = require("../../utils/data/characters");
const responseManager = require("../../utils/features/response_manager");

const deleteAccountCodeValidator = async (req, res, next) => {
  const { userId } = req;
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

    const ticket = await Ticket.findOne({ userId, type: "delete-account" })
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

    await Ticket.deleteMany({ userId, type: "password-update" });

    let delay = 1000 * 60 * 10;

    if (ticket.createdAt.getTime() + delay < Date.now()) {
      throw new Error(
        "This code is no longer valid or the request associated with it has expired."
      );
    }

    next();
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = deleteAccountCodeValidator;

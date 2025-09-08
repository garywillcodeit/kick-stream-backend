const responseManager = require("../../../utils/features/response_manager");
const isNull = require("../../../utils/validators/is_null");
const xssProtection = require("../../security/xss_attack.middleware");

const reportValidator = (req, res, next) => {
  const { reason } = req.body;

  try {
    if (isNull(reason)) {
      throw new Error("You must write a reason.");
    }

    if (reason.trim().length < 50) {
      throw new Error(
        "Your reason must be at least 50 characters long for precision."
      );
    }

    if (reason.trim().length > 1000) {
      throw new Error("The reason's length can't exceed 1000 characters.");
    }

    xssProtection(reason);

    req.body = { reason: reason.trim() };

    next();
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = reportValidator;

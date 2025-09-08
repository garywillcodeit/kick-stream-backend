const responseManager = require("../../../utils/features/response_manager");
const isNull = require("../../../utils/validators/is_null");

const suspendUserValidator = (req, res, next) => {
  try {
    const { type } = req.body;

    if (isNull(type)) {
      throw new Error("You must select a suspension type.");
    }

    if (!["temporary", "permanent"].includes(type)) {
      throw new Error("The suspension type is incorrect.");
    }

    req.body = { type };

    next();
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = suspendUserValidator;

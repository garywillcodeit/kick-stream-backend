const { isValidObjectId } = require("mongoose");
const responseManager = require("../../../utils/features/response_manager");
const isNull = require("../../../utils/validators/is_null");
const Error401 = require("../../../errors/error_401.error");

const firstLoginCatValidator = (req, res, next) => {
  const { categoryIds } = req.body;
  try {
    if (isNull(categoryIds)) {
      throw new Error("You must select at least 3 categories.");
    }

    for (let id of categoryIds) {
      if (!isValidObjectId(id)) {
        throw new Error("There is a problem with the selected categories.");
      }
    }

    req.body = { categoryIds };

    next();
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = firstLoginCatValidator;

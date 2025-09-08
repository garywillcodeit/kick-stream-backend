const responseManager = require("../../../utils/features/response_manager");
const isNull = require("../../../utils/validators/is_null");
const { isValidObjectId } = require("mongoose");

const updateContentValidator = async (req, res, next) => {
  const { title, categories } = req.body;

  try {
    if (isNull(categories)) {
      throw new Error("You must select at least one category.");
    }

    for (let id of categories) {
      if (!isValidObjectId(id)) {
        throw new Error(
          "There is a problem with the selected categories. Please, retry."
        );
      }
    }

    if (isNull(title)) {
      throw new Error("You must write a title.");
    }

    if (title.trim().length > 200) {
      throw new Error("The title length cannot exceed 200 characters.");
    }

    req.body = {
      title: title.trim().replace(/\s+/g, " "),
      categories,
    };

    next();
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = updateContentValidator;

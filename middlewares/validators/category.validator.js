const Category = require("../../models/category.model");
const responseManager = require("../../utils/features/response_manager");
const isNull = require("../../utils/validators/is_null");

const categoryValidator = async (req, res, next) => {
  const { name } = req.body;
  const { id } = req.params;
  try {
    if (isNull(name)) throw new Error("You must write a category");

    let filter = {
      $or: [
        { name },
        { name: name.toLowerCase() },
        { name: name.toUpperCase() },
      ],
    };
    if (req.method === "PUT") {
      if (!id)
        throw new Error(
          "Problem found with this category's id. Please, try again."
        );
      filter._id = { $ne: id };
    }

    const existingCat = await Category.findOne(filter);

    if (existingCat) throw new Error("This category already exist.");

    req.body = { name };

    next();
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = categoryValidator;

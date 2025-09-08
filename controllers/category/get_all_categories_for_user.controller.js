const Category = require("../../models/category.model");
const responseManager = require("../../utils/features/response_manager");

const getAllCategoriesCtrl = async (req, res) => {
  try {
    const categories = await Category.find().select("name");

    res.status(200).json(categories);
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = getAllCategoriesCtrl;

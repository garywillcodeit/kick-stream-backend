const Category = require("../../models/category.model");
const responseManager = require("../../utils/features/response_manager");
const slugify = require("../../utils/features/slugify");

const updateCategoryCtrl = async (req, res) => {
  const { name } = req.body;
  const { id } = req.params;
  try {
    const category = await Category.findByIdAndUpdate(
      id,
      { name, slug: slugify(name) },
      { new: true }
    );

    res.status(201).json({ category, msg: "Category successfully updated." });
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = updateCategoryCtrl;

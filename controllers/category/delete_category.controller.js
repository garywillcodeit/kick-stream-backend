const { isValidObjectId } = require("mongoose");
const Category = require("../../models/category.model");
const Content = require("../../models/content.model");
const Scoring = require("../../models/scoring.model");
const responseManager = require("../../utils/features/response_manager");
const Error404 = require("../../errors/error_404.error");
const { ObjectId } = require("mongoose").Types;

const deleteCategoryCtrl = async (req, res) => {
  const { id } = req.params;

  try {
    if (!isValidObjectId(id))
      throw new Error404("This category does not exist.");

    const category = await Category.findByIdAndDelete(id);

    if (!category) {
      throw new Error404("This category does not exist.");
    }

    await Content.updateMany(
      { categories: id },
      { $pull: { categories: new ObjectId(id) } }
    );

    await Scoring.deleteMany({ catId: id });

    res
      .status(200)
      .send(`The category "${category.name}" has been succesfully deleted.`);
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = deleteCategoryCtrl;

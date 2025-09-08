const categoryAutoCompletion = require("../../services/category_autocomplete/categoryAutoCompletion");
const responseManager = require("../../utils/features/response_manager");

const categoriesAutoCompCtrl = (req, res) => {
  const { title } = req.body;
  try {
    if (title.trim().length > 200) {
      throw new Error("The title length cannot exceed 200 characters.");
    }

    const categories = categoryAutoCompletion(title);

    res.status(200).json(categories);
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = categoriesAutoCompCtrl;

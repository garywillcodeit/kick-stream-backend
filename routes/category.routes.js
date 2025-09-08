const router = require("express").Router();
const createCategory = require("../controllers/category/create_category.controller");
const findAllCategoriesCtrl = require("../controllers/category/find_all_categories.controller");
const updateCategoryCtrl = require("../controllers/category/update_category.controller");
const deleteCategoryCtrl = require("../controllers/category/delete_category.controller");
const categoryValidator = require("../middlewares/validators/category.validator");

router.post("/", categoryValidator, createCategory);
router.get("/", findAllCategoriesCtrl);
router.put("/:id", categoryValidator, updateCategoryCtrl);
router.delete("/:id", deleteCategoryCtrl);

module.exports = router;

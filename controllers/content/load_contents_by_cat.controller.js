const Category = require("../../models/category.model");
const loadContent = require("../../services/content/load_content.service");
const responseManager = require("../../utils/features/response_manager");
const getValidObjectIds = require("../../utils/features/get_valid_object_id");
const increaseCategoryScore = require("../interaction/increase_category_score.service");

const loadContentByCat = async (req, res) => {
  let { userId, unloggedUserId } = req;
  let excludedIds = getValidObjectIds(req.body.excludedIds);
  const { slug } = req.params;
  let errorData = {};

  try {
    const category = await Category.findOne({ slug });

    let filters = {
      userId,
      unloggedUserId,
      $sample: { size: 10 },
      excludedIds,
      $match: { status: "validated" },
    };

    if (category) {
      filters.$match.categories = category._id;
    } else {
      errorData = {
        _id: "404-error",
        status: "404-error",
        contentType: "category",
        categories: [],
      };
    }

    let promises = [loadContent(filters)];

    if (excludedIds.length === 0) {
      promises.push(
        increaseCategoryScore({
          catId: category._id.toString(),
          userId,
          unloggedUserId,
        })
      );
    }

    let [contents] = await Promise.all(promises);

    contents = category ? contents : [errorData, ...contents];

    res.status(200).json(contents);
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = loadContentByCat;

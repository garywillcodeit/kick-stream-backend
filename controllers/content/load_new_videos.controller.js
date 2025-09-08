const Dislike = require("../../models/dislike.model");
const Scoring = require("../../models/scoring.model");
const loadContent = require("../../services/content/load_content.service");
const responseManager = require("../../utils/features/response_manager");
const getValidObjectIds = require("../../utils/features/get_valid_object_id");

const loadNewVideos = async (req, res) => {
  const { userId, unloggedUserId } = req;

  let excludedIds = getValidObjectIds(req.body.excludedIds);

  try {
    let [dislikes, categories] = await Promise.all([
      Dislike.find({ userId, unloggedUserId }).select("-_id contentId").lean(),
      Scoring.find({ userId, unloggedUserId })
        .sort({ score: -1 })
        .limit(3)
        .select("catId score")
        .populate("catId")
        .lean(),
    ]);

    dislikes = dislikes.map((e) => e.contentId.toString());
    excludedIds = [...excludedIds, ...dislikes];

    categories = categories.map((e) => e.catId._id);

    const filters = (size, categories) => {
      const filters = {
        userId,
        unloggedUserId,
        $sample: { size },
        excludedIds,
        $match: { status: "validated" },
      };

      if (categories && categories.length > 0) {
        filters.$match.$or = [
          { categories: { $in: categories } },
          { aiCategories: { $in: categories } },
        ];
      }

      return filters;
    };

    let mainContents = await loadContent(filters(10, categories));

    const otherContents =
      mainContents.length < 10
        ? await loadContent(filters(10 - mainContents.length))
        : [];

    let contents = [...mainContents, ...otherContents];

    res.status(200).json(contents);
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = loadNewVideos;

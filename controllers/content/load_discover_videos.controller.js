const loadContent = require("../../services/content/load_content.service");
const getDislikedContentIds = require("../../services/interaction/get_disliked_content_ids.service");
const responseManager = require("../../utils/features/response_manager");
const getValidObjectIds = require("../../utils/features/get_valid_object_id");
const loadDiscoverVideos = async (req, res) => {
  let { userId, unloggedUserId } = req;
  let excludedIds = getValidObjectIds(req.body.excludedIds);

  try {
    let dislikedContentIds = await getDislikedContentIds(userId);

    excludedIds = [...excludedIds, ...dislikedContentIds];

    const filters = {
      userId,
      unloggedUserId,
      $sample: { size: 20 },
      excludedIds,
      $match: { status: "validated" },
    };

    let contents = await loadContent(filters);

    res.status(200).json(contents);
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = loadDiscoverVideos;

const loadLikedContentsService = require("../../services/content/load_liked_content.service");
const responseManager = require("../../utils/features/response_manager");
const getValidObjectIds = require("../../utils/features/get_valid_object_id");

const getLikedVideoBySlug = async (req, res) => {
  let excludedIds = getValidObjectIds(req.body.excludedIds);
  const { slug } = req.params;

  try {
    let contents = await loadLikedContentsService(req, excludedIds, slug);

    res.status(200).json(contents);
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = getLikedVideoBySlug;

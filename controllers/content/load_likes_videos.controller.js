const loadAlsoLike = require("../../services/content/load_also_like.service");
const loadLikedContentsService = require("../../services/content/load_liked_content.service");
const responseManager = require("../../utils/features/response_manager");
const getValidObjectIds = require("../../utils/features/get_valid_object_id");

const loadLikedVideos = async (req, res) => {
  let excludedIds = getValidObjectIds(req.body.excludedIds);

  try {
    const contents = await loadLikedContentsService(req, excludedIds);

    res.status(200).json(contents);
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = loadLikedVideos;

const responseManager = require("../../utils/features/response_manager");
const getVideoByUserSrvc = require("../../services/content/get_videos_by_user.service");
const getValidObjectIds = require("../../utils/features/get_valid_object_id");

const findVideosByUser = async (req, res) => {
  const { userId } = req.params;
  let excludedIds = getValidObjectIds(req.body.excludedIds);

  try {
    const videos = await getVideoByUserSrvc(userId, excludedIds);

    res.status(200).json(videos);
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = findVideosByUser;

const Error404 = require("../../errors/error_404.error");
const getNextVideoService = require("../../services/content/get_next_video.service");
const responseManager = require("../../utils/features/response_manager");

const getNextVideo = async (req, res) => {
  const { id } = req.params;
  try {
    const content = await getNextVideoService(id);

    if (!content) {
      throw new Error404("No video found.");
    }

    res.status(200).json(content);
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = getNextVideo;

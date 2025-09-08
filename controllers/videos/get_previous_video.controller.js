const Error404 = require("../../errors/error_404.error");
const getPreviousVideoService = require("../../services/content/get_previous_video.service");
const responseManager = require("../../utils/features/response_manager");

const getPreviousVideo = async (req, res) => {
  const { id } = req.params;
  try {
    const content = await getPreviousVideoService(id);

    if (!content) {
      throw new Error404("No video found.");
    }

    res.status(200).json(content);
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = getPreviousVideo;

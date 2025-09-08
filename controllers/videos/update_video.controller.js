const Content = require("../../models/content.model");
const getCloudfrontSignedUrl = require("../../services/aws/get_signed_url.service");
const responseManager = require("../../utils/features/response_manager");

const updateVideoCtrl = async (req, res) => {
  const { body, file } = req;
  const { id } = req.params;
  try {
    let video = await Content.findByIdAndUpdate(id, body, { new: true })
      .populate("categories")
      .select("-userId -adminId")
      .lean();

    if (file) {
      video.videoUrl = getCloudfrontSignedUrl(video.videoPath);
    }

    res.status(200).json({ video, msg: "Video successfully updated." });
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = updateVideoCtrl;

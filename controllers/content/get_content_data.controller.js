const ContentNotFoundError = require("../../errors/content_not_found.error");
const Content = require("../../models/content.model");
const getCloudfrontSignedUrl = require("../../services/aws/get_signed_url.service");
const responseManager = require("../../utils/features/response_manager");

const getContentDataCtrl = async (req, res) => {
  const { userId } = req;
  const { slug } = req.params;

  try {
    const content = await Content.findOne({ slug, userId })
      .select("-_id videoPath title categories")
      .lean();

    if (!content) {
      throw new ContentNotFoundError();
    }

    content.videoUrl = getCloudfrontSignedUrl(content.videoPath);

    res.status(200).json(content);
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = getContentDataCtrl;

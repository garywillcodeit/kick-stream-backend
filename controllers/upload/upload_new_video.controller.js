const Content = require("../../models/content.model");
const User = require("../../models/user.model");
const getFrontendS3SignedUrl = require("../../services/aws/get_frontend_s3_signed_url.service");
const responseManager = require("../../utils/features/response_manager");
const slugify = require("../../utils/features/slugify");

const uploadNewVideoCtrl = async (req, res) => {
  const { userId, body } = req;

  try {
    const slug = slugify(body.title, true);

    const uploadURL = await getFrontendS3SignedUrl(slug, body.originalSize);

    const content = await Content.create({
      ...body,
      userId,
      slug,
      status: "waiting-for-upload",
      tmpVideoPath: slug,
    });

    const { lastVideoUpload } = await User.findByIdAndUpdate(
      userId,
      {
        lastVideoUpload: Date.now(),
      },
      { new: true }
    ).select("lastVideoUpload");

    res.status(200).json({ lastVideoUpload, uploadURL, id: content._id });
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = uploadNewVideoCtrl;

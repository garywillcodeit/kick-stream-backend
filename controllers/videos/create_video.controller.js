const Content = require("../../models/content.model");
const getCloudfrontSignedUrl = require("../../services/aws/get_signed_url.service");
const responseManager = require("../../utils/features/response_manager");
const slugify = require("../../utils/features/slug_definer");

const createVideo = async (req, res) => {
  const { adminId, body } = req;

  try {
    const slug = slugify(body.title, true);

    let video = await Content.create({
      ...body,
      adminId,
      slug,
      status: "validated",
    });

    video = await Content.findById(video._id.toString())
      .select("-userId -adminId")
      .populate("categories")
      .lean();

    video.videoUrl = getCloudfrontSignedUrl(video.videoPath);

    res.status(201).json({ video, msg: "Video successfully uploaded." });
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = createVideo;

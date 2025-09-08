const { isValidObjectId } = require("mongoose");
const Category = require("../../models/category.model");
const Content = require("../../models/content.model");
const getCloudfrontSignedUrl = require("../../services/aws/get_signed_url.service");
const responseManager = require("../../utils/features/response_manager");
const Error404 = require("../../errors/error_404.error");

const videoInitController = async (req, res) => {
  const { id } = req.query;
  try {
    let requests = [Category.find()];

    if (id) {
      if (!isValidObjectId(id)) {
        throw new Error404("This video does not exist.");
      }

      requests.push(
        Content.findOne({ _id: id, status: { $ne: "deleted" } })
          .select("-userId")
          .populate("categories")
          .lean()
      );
    }

    let [categories, video] = await Promise.all(requests);

    if (id && !video) {
      throw new Error404("This video does not exist.");
    }

    if (video) {
      video.videoUrl = getCloudfrontSignedUrl(video.videoPath);
    }

    res.status(200).json({ categories, video });
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = videoInitController;

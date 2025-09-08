const ContentLike = require("../../models/content_like.model");
const responseManager = require("../../utils/features/error_manager");

const contentUnlikeController = async (req, res) => {
  const { userId, unloggedUserId } = req;
  const { id: contentId } = req.params;
  try {
    await ContentLike.deleteMany({ userId, unloggedUserId, contentId });

    res.status(200).json({ isLiked: false });
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = contentUnlikeController;

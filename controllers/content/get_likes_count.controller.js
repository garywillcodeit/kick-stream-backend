const ContentLike = require("../../models/content_like.model");
const responseManager = require("../../utils/features/response_manager");

const getLikesCount = async (req, res) => {
  const { userId, unloggedUserId } = req;

  try {
    const filter = { userId, unloggedUserId };

    const likeCount = await ContentLike.countDocuments(filter);

    res.status(200).json({ likeCount });
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = getLikesCount;

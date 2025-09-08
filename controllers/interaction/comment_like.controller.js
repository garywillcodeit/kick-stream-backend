const CommentLike = require("../../models/comment_like.model");
const responseManager = require("../../utils/features/response_manager");

const commentLikeController = async (req, res) => {
  const { userId, unloggedUserId } = req;
  const { id: commentId } = req.params;
  let isLiked = false;
  let count = -1;
  try {
    const like = await CommentLike.findOneAndDelete({
      commentId,
      userId,
      unloggedUserId,
    });

    if (!like) {
      await CommentLike.create({ userId, unloggedUserId, commentId });
      isLiked = true;
      count = 1;
    }

    res.status(200).json({ isLiked, count });
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = commentLikeController;

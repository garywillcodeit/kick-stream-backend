const { isValidObjectId } = require("mongoose");
const Comment = require("../../models/comment.model");
const CommentLike = require("../../models/comment_like.model");
const responseManager = require("../../utils/features/response_manager");
const Error404 = require("../../errors/error_404.error");
const Report = require("../../models/report.model");

const deleteOneCommentCtrl = async (req, res) => {
  const { id } = req.params;
  let { userId, unloggedUserId } = req;

  userId = userId || unloggedUserId;

  try {
    if (!isValidObjectId(id))
      throw new Error404("This comment does not exist.");

    const comment = await Comment.findOneAndDelete({ _id: id, userId });

    if (!comment) throw new Error404("This comment does not exist.");

    const [commentCount] = await Promise.all([
      Comment.countDocuments({
        contentId: comment.contentId.toString(),
      }),
      CommentLike.deleteMany({ commentId: id }),
      Report.deleteMany({ commentId: id }),
    ]);

    res
      .status(200)
      .json({ msg: "Comment successfully deleted!", commentCount });
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = deleteOneCommentCtrl;

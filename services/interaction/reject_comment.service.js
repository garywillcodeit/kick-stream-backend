const Error404 = require("../../errors/error_404.error");
const Comment = require("../../models/comment.model");
const CommentLike = require("../../models/comment_like.model");
const Warning = require("../../models/warning.model");
const commentRejectionEmailSender = require("../mail/comment_rejection_sender.email");

const rejectCommentService = async (id, reason) => {
  const comment = await Comment.findById(id)
    .populate([
      { path: "userId", select: "username email" },
      { path: "contentId", select: "title" },
    ])
    .lean();

  if (!comment) {
    throw new Error404("This comment does not exist.");
  }

  const emailData = {
    username: comment.userId.username,
    email: comment.userId.email,
    title: comment.contentId.title,
    reason,
    comment: comment.comment,
  };

  const promises = [
    Comment.deleteOne({ _id: id }),
    CommentLike.deleteMany({ commentId: id }),
    Warning.create({
      userId: comment.userId._id.toString(),
      type: "comment-rejection",
    }),
    commentRejectionEmailSender(emailData),
  ];

  await Promise.all(promises);
};

module.exports = rejectCommentService;

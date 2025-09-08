const Comment = require("../../models/comment.model");

const countCommentDocsSrvc = async (contentId) => {
  try {
    return await Comment.countDocuments({
      contentId,
    });
  } catch (error) {
    throw new Error(error);
  }
};

module.exports = countCommentDocsSrvc;

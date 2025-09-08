const Comment = require("../../models/comment.model");
const { ObjectId } = require("mongoose").Types;

const checkIdenticalComments = async (userId) => {
  let isCommentSpammer = false;
  const last2days = new Date(Date.now() - 48 * 60 * 60 * 1000);

  const [comment] = await Comment.aggregate([
    {
      $match: {
        userId: new ObjectId(userId),
        createdAt: { $gt: last2days },
      },
    },
    {
      $group: {
        _id: "$comment",
        count: { $sum: 1 },
      },
    },
    {
      $match: {
        count: { $gt: 1 },
      },
    },
    {
      $sort: { count: -1 },
    },
    { $limit: 1 },
  ]);

  if (comment?.count >= 5) {
    isCommentSpammer = true;
  }

  return isCommentSpammer;
};

module.exports = checkIdenticalComments;

const Comment = require("../../models/comment.model");

const findAllComments = async (req, res) => {
  const { commentsIds } = req.body;

  try {
    let comments = await Comment.find({ _id: { $nin: commentsIds } })
      .populate("userId")
      .limit(10)
      .lean();

    comments = comments.map((e) => ({ ...e, type: "comment" }));

    res.status(200).json(comments);
  } catch (error) {
    res.status(404).send(error);
  }
};

module.exports = findAllComments;

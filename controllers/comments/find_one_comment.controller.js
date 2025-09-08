const Error404 = require("../../errors/error_404.error");
const Comment = require("../../models/comment.model");
const {
  getUserAvatarUrl,
} = require("../../services/aws/get_avatar_signed_url.service");
const responseManager = require("../../utils/features/response_manager");

const findOneComment = async (req, res) => {
  const { id } = req.params;

  try {
    let comment = await Comment.findById(id).populate("userId").lean();

    if (!comment) {
      throw new Error404("No comment found.");
    }

    comment.avatarUrls = getUserAvatarUrl(comment.userId);

    res.status(200).json(comment);
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = findOneComment;

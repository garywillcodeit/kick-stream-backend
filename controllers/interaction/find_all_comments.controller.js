const { isValidObjectId, default: mongoose } = require("mongoose");
const loadComments = require("../../services/interaction/load_comment.service");
const responseManager = require("../../utils/features/response_manager");
const countCommentDocsSrvc = require("../../services/interaction/count_comment_docs.service");
const Error404 = require("../../errors/error_404.error");
const getValidObjectIds = require("../../utils/features/get_valid_object_id");

const findAllCommentCtrl = async (req, res) => {
  const { id } = req.params;
  let { userId, unloggedUserId, body } = req;
  let excludedIds = getValidObjectIds(body.excludedIds);

  userId = userId || unloggedUserId;

  try {
    if (!isValidObjectId(id))
      throw new Error404("This content does not exist.");

    const contentId = new mongoose.Types.ObjectId(id);

    excludedIds = excludedIds.map((item) => new mongoose.Types.ObjectId(item));

    const filters = {
      userId,
      $match: {
        contentId,
        _id: { $nin: excludedIds },
        deletedAt: { $exists: false },
      },
      $limit: 20,
    };

    const [comments, commentCount] = await Promise.all([
      loadComments(filters),
      countCommentDocsSrvc(contentId),
    ]);

    res.status(200).json({ comments, commentCount });
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = findAllCommentCtrl;

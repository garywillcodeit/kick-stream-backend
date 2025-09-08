const Comment = require("../../models/comment.model");
const Report = require("../../models/report.model");
const responseManager = require("../../utils/features/response_manager");

const createCommentReportCtrl = async (req, res) => {
  const { userId: reportedBy, body } = req;
  const { id } = req.params;

  try {
    const comment = await Comment.findOne({ _id: id }).select("_id");

    if (!comment) {
      throw new Error404("This comment does not exist.");
    }

    const commentId = comment._id.toString();

    const report = await Report.findOne({ commentId, reportedBy });

    if (report) {
      throw new Error("You have already reported this comment.");
    }

    await Report.create({
      reportedBy,
      commentId,
      reason: body.reason,
    });

    res
      .status(201)
      .json({ msg: "This comment has been successfully reported!" });
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = createCommentReportCtrl;

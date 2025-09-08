const responseManager = require("../../../utils/features/response_manager");
const Report = require("../../../models/report.model");
const getReportByIdService = require("../../../services/report/get_report_by_id.service");
const suspendAccountPermanently = require("../../../services/user/suspend_account_permanently.service");
const rejectVideoService = require("../../../services/content/reject_video.service");
const rejectCommentService = require("../../../services/interaction/reject_comment.service");

const validateReportCtrl = async (req, res) => {
  const { adminId } = req;
  const { id } = req.params;
  const { adminReason } = req.body;

  try {
    let report = await getReportByIdService(id);

    const { profileId, contentId, commentId } = report;

    let promises = [Report.deleteOne({ _id: id })];

    if (profileId) {
      promises.push(
        suspendAccountPermanently(profileId._id.toString(), adminId)
      );
    } else if (contentId) {
      promises.push(rejectVideoService(contentId._id.toString()));
    } else if (commentId) {
      promises.push(
        rejectCommentService(commentId._id.toString(), adminReason)
      );
    }

    await Promise.all(promises);

    res
      .status(200)
      .json({ msg: "Report successfully validated & element deleted!" });
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = validateReportCtrl;

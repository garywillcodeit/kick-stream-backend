const Report = require("../../../models/report.model");
const {
  getUserAvatarUrl,
} = require("../../../services/aws/get_avatar_signed_url.service");
const getCloudfrontSignedUrl = require("../../../services/aws/get_signed_url.service");
const getReportByIdService = require("../../../services/report/get_report_by_id.service");
const responseManager = require("../../../utils/features/response_manager");

const getReportById = async (req, res) => {
  const { id } = req.params;

  try {
    let report = await getReportByIdService(id);

    let filter = {};

    if (report.profileId) {
      report.type = "profile";
      report.profile = report.profileId;

      if (report.profile?.avatar?.path) {
        report.profile.avatarUrls = getUserAvatarUrl(report.profile);
      }
      filter.profileId = report.profileId._id.toString();
      delete report.profileId;
      delete report.profile.avatar;
    } else if (report.commentId) {
      report.type = "comment";
      report.comment = report.commentId;
      filter.commentId = report.commentId._id.toString();
      delete report.commentId;
    } else if (report.contentId) {
      report.type = "content";
      report.content = report.contentId;
      filter.contentId = report.contentId._id.toString();

      if (report.content.videoPath) {
        report.content.videoUrl = getCloudfrontSignedUrl(
          report.content.videoPath
        );
      }

      delete report.contentId;
    }

    report[report.type].nbOfReports = await Report.countDocuments(filter);
    report.reporterName = report.reportedBy.username;

    delete report.contentId;
    delete report.reportedBy;

    res.status(200).json(report);
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = getReportById;

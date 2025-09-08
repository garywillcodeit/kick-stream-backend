const Report = require("../../models/report.model");

const getReportByIdService = async (id) => {
  let report = await Report.findById(id)
    .populate([
      { path: "reportedBy", select: "username avatar" },
      {
        path: "contentId",
        populate: { path: "userId", select: "username email avatar" },
      },
      { path: "profileId", select: " username avatar email" },
      {
        path: "commentId",
        populate: [
          { path: "userId", select: "username email avatar" },
          {
            path: "contentId",
            select: "title slug thumbnails videoPath",
          },
        ],
      },
    ])
    .lean();

  if (!report) {
    throw new Error404("This report does not exist.");
  }

  return report;
};

module.exports = getReportByIdService;

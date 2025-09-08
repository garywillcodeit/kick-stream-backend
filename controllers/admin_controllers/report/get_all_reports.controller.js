const Report = require("../../../models/report.model");
const getValidObjectIds = require("../../../utils/features/get_valid_object_id");
const responseManager = require("../../../utils/features/response_manager");

const getAllReportsCtrl = async (req, res) => {
  let excludedIds = getValidObjectIds(req.body.excludedIds);

  try {
    let reports = await Report.find({
      reviewedBy: { $exists: false },
      _id: { $nin: excludedIds },
    })
      .sort({ createdAt: 1 })
      .limit(20)
      .select("contentId profileId commentId reason createdAt")
      .lean();

    reports = reports.map((e) => {
      if (e.profileId) {
        e.type = "profile";
      } else if (e.commentId) {
        e.type = "comment";
      } else if (e.contentId) {
        e.type = "content";
      }

      delete e.profileId;
      delete e.commentId;
      delete e.contentId;

      return e;
    });

    res.status(200).json(reports);
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = getAllReportsCtrl;

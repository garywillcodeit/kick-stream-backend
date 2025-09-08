const ContentNotFoundError = require("../../errors/content_not_found.error");
const Content = require("../../models/content.model");
const Report = require("../../models/report.model");
const responseManager = require("../../utils/features/response_manager");

const createContentReportCtrl = async (req, res) => {
  const { userId: reportedBy, body } = req;
  const { id } = req.params;

  try {
    const content = await Content.findById(id).select("_id").lean();

    if (!content) {
      throw new ContentNotFoundError();
    }

    const report = await Report.findOne({ contentId: id, reportedBy });

    if (report) {
      throw new Error("You have already reported this video.");
    }

    await Report.create({
      reportedBy,
      contentId: id,
      reason: body.reason,
    });

    res.status(201).json({ msg: "This video has been successfully reported!" });
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = createContentReportCtrl;

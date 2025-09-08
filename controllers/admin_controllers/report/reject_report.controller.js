const responseManager = require("../../../utils/features/response_manager");
const Error404 = require("../../../errors/error_404.error");
const Report = require("../../../models/report.model");

const rejectReportCtrl = async (req, res) => {
  const { adminId } = req;
  const { id } = req.params;
  try {
    const report = await Report.findByIdAndUpdate(id, {
      status: "rejected",
      reviewedBy: adminId,
      reviewedAt: Date.now(),
    });

    if (!report) {
      throw new Error404("This report does not exist.");
    }

    res.status(200).json({ msg: "The report has been rejected." });
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = rejectReportCtrl;

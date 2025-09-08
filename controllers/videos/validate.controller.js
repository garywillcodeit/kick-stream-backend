const Content = require("../../models/content.model");
const responseManager = require("../../utils/features/response_manager");

const validateVideoCtrl = async (req, res) => {
  const { adminId } = req;
  const { id } = req.params;
  try {
    let content = await Content.findById(id);

    if (content.isInfected) {
      throw new Error("This video is infected. You cannot validate it.");
    }

    content = await Content.findByIdAndUpdate(
      id,
      {
        status: "waiting-for-process",
        approvedBy: adminId,
      },
      { new: true }
    ).select("status approvedBy");

    res.status(200).json({
      content,
      msg: "The video has been validated. It would be processed soon.",
    });
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = validateVideoCtrl;

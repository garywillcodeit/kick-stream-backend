const ContentNotFoundError = require("../../errors/content_not_found.error");
const Content = require("../../models/content.model");
const responseManager = require("../../utils/features/response_manager");

const switchToWaitProcessCtrl = async (req, res) => {
  const { userId } = req;
  const { id } = req.params;
  try {
    const content = await Content.findOneAndUpdate(
      { _id: id, userId },
      { status: "waiting-for-process" }
    );

    if (!content) {
      throw new ContentNotFoundError();
    }

    res.status(200).json({
      msg: "Your video has been successfuly uploaded. It will be available soon.",
    });
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = switchToWaitProcessCtrl;

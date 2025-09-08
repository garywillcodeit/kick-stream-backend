const responseManager = require("../../utils/features/response_manager");
const rejectVideoService = require("../../services/content/reject_video.service");

const rejectVideoCtrl = async (req, res) => {
  const { id } = req.params;

  try {
    const msg = await rejectVideoService(id, reason);
    res.status(200).json({ msg });
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = rejectVideoCtrl;

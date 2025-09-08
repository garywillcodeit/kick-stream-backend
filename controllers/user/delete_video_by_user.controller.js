const responseManager = require("../../utils/features/response_manager");
const deleteVideoSrvc = require("../../services/content/delete_video.service");

const deleteUserVideoCtrl = async (req, res) => {
  const { id } = req.params;
  const { userId } = req;
  try {
    await deleteVideoSrvc(id, userId);

    res.status(200).json({ msg: "The video has been successfully deleted!" });
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = deleteUserVideoCtrl;

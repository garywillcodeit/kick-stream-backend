const getNextVideoService = require("../../services/content/get_next_video.service");
const getPreviousVideoService = require("../../services/content/get_previous_video.service");
const responseManager = require("../../utils/features/response_manager");
const deleteVideoSrvc = require("../../services/content/delete_video.service");

const deleteVideoCtrl = async (req, res) => {
  const { id } = req.params;
  try {
    await deleteVideoSrvc(id);

    let content = await getNextVideoService(id);

    if (!content) {
      content = await getPreviousVideoService(id);
    }

    res.status(200).json({ msg: "Video successfully deleted.", content });
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = deleteVideoCtrl;

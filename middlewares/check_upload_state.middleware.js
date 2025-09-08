const Error401 = require("../errors/error_401.error");
const State = require("../models/state.model");
const responseManager = require("../utils/features/response_manager");

const checkUploadStateMdwr = async (req, res, next) => {
  try {
    const state = await State.findById(process.env.MEDIA_UPLOAD_STATE_ID);

    if (!state.isActive) {
      if (req.originalUrl === "/api/v1/upload/avatar/new") {
        error = "Avatar uploads are not allowed for the moment.";
      } else if (req.originalUrl === "/api/v1/upload/video/new") {
        error = "Video uploads are not allowed for the moment.";
      }

      throw new Error401(error, { isUploadAllowed: false });
    }

    next();
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = checkUploadStateMdwr;

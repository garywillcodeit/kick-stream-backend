const checkUserUploadLimit = require("../../../services/user/check_user_upload_limit.service");
const responseManager = require("../../../utils/features/response_manager");
const isNull = require("../../../utils/validators/is_null");
const { isValidObjectId } = require("mongoose");

const newVideoValidator = async (req, res, next) => {
  const { userId } = req;
  const {
    title,
    categories,
    duration,
    mimetype,
    size,
    videoHeight,
    videoWidth,
  } = req.body;

  try {
    if (isNull(categories)) {
      throw new Error("You must select at least one category.");
    }

    for (let id of categories) {
      if (!isValidObjectId(id)) {
        throw new Error(
          "There is a problem with the selected categories. Please, retry."
        );
      }
    }

    if (isNull(title)) {
      throw new Error("You must write a title.");
    }

    if (title.trim().length > 200) {
      throw new Error("The title length cannot exceed 200 characters.");
    }

    if (!["video/mp4", "video/quicktime"].includes(mimetype)) {
      throw new Error("Only MP4 & MOV videos are accepted.");
    }

    if (isNull(size) || isNull(videoHeight) || isNull(videoWidth)) {
      throw new Error("The video metadata are missing.");
    }

    if (size > 3 * 1024 * 1024 * 1024) {
      throw new Error("The size of the video can't exceed 3GB.");
    }

    if (!videoHeight || !videoHeight || !duration) {
      throw new Error("Unable to load this video.");
    }

    if (videoHeight < videoWidth) {
      throw new Error("Only vertical video are allowed.");
    }

    if (videoWidth < 480) {
      reject("The video quality is not good enough to be uploaded.");
    }

    if (videoWidth > 2160) {
      reject("The video resolution exceeds the maximum allowed (4K).");
    }

    if (duration < 10) {
      throw new Error("The video can't be less than 10 seconds long.");
    }

    if (duration > 300) {
      throw new Error("The video duration can't exceed 5 minutes.");
    }

    await checkUserUploadLimit(userId, true);

    req.body = {
      title: title.trim().replace(/\s+/g, " "),
      categories,
      duration,
      originalMimetype: mimetype,
      originalSize: size,
      originalWidth: videoWidth,
      originalHeight: videoHeight,
    };

    next();
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = newVideoValidator;

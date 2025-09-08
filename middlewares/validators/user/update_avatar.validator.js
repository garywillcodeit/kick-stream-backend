const responseManager = require("../../../utils/features/response_manager");
const allowedImgTypes = require("../../../utils/data/allowed_image_types");

const updateAvatarValidator = async (req, res, next) => {
  const { size, type } = req.body;

  try {
    if (req.userData?.avatar) {
      let { tmpPath, status, scanned, lastUpdate, updateCount } =
        req.userData.avatar;

      if (tmpPath && !scanned) {
        throw new Error("A request to change your avatar is in progress.");
      }

      if (["waiting-for-upload", "waiting-for-process"].includes(status)) {
        throw new Error("An update for your avatar is already in progress.");
      }

      if (lastUpdate) {
        lastUpdate = lastUpdate.getTime(lastUpdate);

        if (lastUpdate + 1000 * 60 * 60 * 24 > Date.now() && updateCount >= 3) {
          throw new Error(
            "You have reached the daily limit of avatar updates."
          );
        }
      }
    }

    if (size <= 0) {
      throw new Error("You most upload an image.");
    }

    if (size > 20 * 1024 * 1024) {
      throw new Error("This image is too eavy (20Mo maximum allowed).");
    }

    if (!allowedImgTypes.includes(type)) {
      throw new Error("Only JPG, JPEG, WEBP and PNG images are allowed.");
    }

    req.body = { size, uploadType: type };

    next();
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = updateAvatarValidator;

const User = require("../../models/user.model");
const getFrontendS3SignedUrl = require("../../services/aws/get_frontend_s3_signed_url.service");
const fileFormatDefiner = require("../../utils/features/file_format_definer");
const responseManager = require("../../utils/features/response_manager");

const updateUserAvatarController = async (req, res) => {
  const { userId, userData } = req;
  const { uploadType, size } = req.body;

  try {
    const format = fileFormatDefiner(uploadType);
    const tmpPath = `${userData.username}-${Date.now()}.${format}`;
    const update = {
      $set: {
        "avatar.tmpPath": tmpPath,
        "avatar.uploadType": uploadType,
        "avatar.lastUpdate": Date.now(),
        isFirstLogin: false,
      },
    };

    if (userData.avatar) {
      let { lastUpdate, updateCount } = userData.avatar;

      lastUpdate = lastUpdate ? lastUpdate.getTime() : null;

      if (
        lastUpdate &&
        lastUpdate + 1000 * 60 * 60 * 24 < Date.now() &&
        updateCount >= 3
      ) {
        update.$set["avatar.updateCount"] = 1;
      } else {
        update.$inc = {};
        update.$inc["avatar.updateCount"] = 1;
      }
    } else {
      update.$set["avatar.updateCount"] = 1;
    }

    const [uploadUrl] = await Promise.all([
      getFrontendS3SignedUrl(tmpPath, size),
      User.updateOne({ _id: userId }, update),
    ]);

    res.status(200).json({ uploadUrl });
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = updateUserAvatarController;

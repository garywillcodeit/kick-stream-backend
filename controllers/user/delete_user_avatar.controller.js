const User = require("../../models/user.model");
const deleteObjectAWS = require("../../services/aws/delete_object.service");
const responseManager = require("../../utils/features/response_manager");

const deleteUserAvatarController = async (req, res) => {
  const { userId, userData } = req;
  const { path, newPath, scanned } = userData.avatar;

  try {
    if (newPath && !scanned) {
      throw new Error("A request to change your avatar is in progress.");
    }

    await User.updateOne(
      { _id: userId },
      {
        $set: {
          "avatar.path": null,
          "avatar.newPath": null,
          "avatar.scanned": false,
        },
      }
    );

    if (userData.avatar.path) {
      await deleteObjectAWS([path, newPath]);
    }

    const msg = "Your profile picture has been deleted.";

    res.status(200).json({ msg });
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = deleteUserAvatarController;

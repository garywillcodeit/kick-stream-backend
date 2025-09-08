const User = require("../../models/user.model");
const responseManager = require("../../utils/features/response_manager");

const switchAvatarStatusCtrl = async (req, res) => {
  const { userId } = req;
  try {
    const update = { $set: { "avatar.status": "waiting-for-process" } };

    await User.findByIdAndUpdate(userId, update);

    const msg =
      "Your avatar has been uploaded! It will be displayed in a few moment.";

    res.status(200).json({ msg });
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = switchAvatarStatusCtrl;

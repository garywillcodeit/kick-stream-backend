const UserNotFoundError = require("../../errors/user_not_found.error");
const User = require("../../models/user.model");
const {
  getUserAvatarUrl,
} = require("../../services/aws/get_avatar_signed_url.service");
const getRejectedCtnCount = require("../../services/content/get_rejected_content.service");
const responseManager = require("../../utils/features/response_manager");

const findOneUserCtrl = async (req, res) => {
  const { id } = req.params;

  try {
    const user = await User.findOne({ _id: id }).select("-password").lean();

    if (!user) {
      throw new UserNotFoundError();
    }

    user.numberOfRejections = await getRejectedCtnCount(id);
    user.numberOfRejections7days = await getRejectedCtnCount(id, 7);

    user.avatarUrls = getUserAvatarUrl(user);

    res.status(200).json(user);
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = findOneUserCtrl;

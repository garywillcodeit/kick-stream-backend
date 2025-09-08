const User = require("../../models/user.model");
const {
  getUserAvatarUrl,
} = require("../../services/aws/get_avatar_signed_url.service");
const responseManager = require("../../utils/features/response_manager");
const getValidObjectIds = require("../../utils/features/get_valid_object_id");

const findAllUsersCtrl = async (req, res) => {
  let excludedIds = getValidObjectIds(req.body.excludedIds);

  try {
    let users = await User.find({
      _id: { $nin: excludedIds },
      isPermanentlySuspended: { $exists: false },
    })
      .select("username avatar")
      .lean();

    users = users.map((e) => {
      e.avatarUrls = getUserAvatarUrl(e);
      return e;
    });

    res.status(200).json(users);
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = findAllUsersCtrl;

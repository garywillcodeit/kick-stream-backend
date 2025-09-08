const Error401 = require("../../errors/error_401.error");
const UserNotFoundError = require("../../errors/user_not_found.error");
const Follow = require("../../models/follow.model");
const Notification = require("../../models/notification.model");
const User = require("../../models/user.model");
const createFollowerSrvc = require("../../services/user/create_follower.service");
const getPastDate = require("../../utils/features/get_past_date");
const responseManager = require("../../utils/features/response_manager");

const createFollowCtrl = async (req, res) => {
  const { userData } = req;
  let { username } = req.params;
  username = username.startsWith("@") ? username.replace("@", "") : username;

  let isFollowed;

  try {
    const followedUser = await User.findOne({ username }).select(
      "_id username email notifications"
    );

    if (!followedUser) {
      throw new UserNotFoundError();
    }

    if (username === userData.username) {
      throw new Error401("You cannot follow yourself.");
    }

    const followedId = followedUser._id.toString();
    const followerId = userData._id.toString();

    let filters = { followedId, followerId };

    isFollowed = await Follow.findOne(filters);

    if (isFollowed) {
      const timestamp = getPastDate("1D");

      await Promise.all([
        Notification.deleteMany({
          actor: followerId,
          recipient: followedId,
          type: "follow",
          createdAt: { $lt: timestamp },
        }),
        Follow.deleteMany(filters),
      ]);
      isFollowed = false;
    } else {
      await createFollowerSrvc({ userData, followedUser });
      isFollowed = true;
    }

    res.status(200).json({ isFollowed });
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = createFollowCtrl;

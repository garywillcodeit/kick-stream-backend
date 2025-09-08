const Follow = require("../../models/follow.model");
const Notification = require("../../models/notification.model");
const getPastDate = require("../../utils/features/get_past_date");
const newFollowerEmailSender = require("../mail/new_follower_sender.email");

const createFollowerSrvc = async ({ userData, followedUser }) => {
  const timestamp = getPastDate("1D");
  const type = "follow";
  const actor = userData._id.toString();
  const recipient = followedUser._id.toString();

  const notification = await Notification.findOne({
    actor,
    recipient,
    type,
    createdAt: { $gt: timestamp },
  });

  let promises = [Follow.create({ followedId: recipient, followerId: actor })];

  if (!notification && followedUser.notifications.newFollower) {
    const emailData = {
      followerName: userData.username,
      followedName: followedUser.username,
      email: followedUser.email,
    };

    promises.push(Notification.create({ actor, recipient, type }));
    promises.push(newFollowerEmailSender(emailData));
  }

  await Promise.all(promises);
};

module.exports = createFollowerSrvc;

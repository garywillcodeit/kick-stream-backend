const Follow = require("../../models/follow.model");
const { getUserAvatarUrl } = require("../aws/get_avatar_signed_url.service");

const getMostFollowedUsers = async () => {
  let users = await Follow.aggregate([
    {
      $group: {
        _id: "$followedId",
        followers: { $sum: 1 },
      },
    },
    { $sort: { followers: -1 } },
    { $limit: 10 },
    {
      $lookup: {
        from: "users",
        localField: "_id",
        foreignField: "_id",
        as: "user",
      },
    },
    {
      $unwind: "$user",
    },
    {
      $addFields: {
        username: "$user.username",
        avatar: "$user.avatar",
        description: "$user.description",
      },
    },

    {
      $project: {
        _id: 0,
        followers: 1,
        username: 1,
        avatar: 1,
        description: 1,
      },
    },
  ]);

  return users.map((e) => {
    e.avatarUrls = getUserAvatarUrl(e);
    delete e.avatar;
    return e;
  });
};

module.exports = getMostFollowedUsers;

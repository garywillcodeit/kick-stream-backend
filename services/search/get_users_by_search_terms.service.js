const Content = require("../../models/content.model");
const User = require("../../models/user.model");
const { getUserAvatarUrl } = require("../aws/get_avatar_signed_url.service");

const getUsersBySearchTerms = async (search) => {
  let usernameFilter = [];

  search.split(" ").forEach((item) => {
    usernameFilter.push({
      username: { $regex: item, $options: "i" },
    });
  });

  let users = await User.aggregate([
    {
      $match: {
        $or: usernameFilter,
      },
    },
    {
      $lookup: {
        from: "follows",
        localField: "_id",
        foreignField: "followedId",
        as: "follows",
      },
    },
    {
      $addFields: {
        followers: {
          $size: "$follows",
        },
      },
    },
    { $sort: { followers: -1 } },
    { $limit: 10 },
    {
      $project: {
        _id: 0,
        username: 1,
        avatar: 1,
        followers: 1,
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

module.exports = getUsersBySearchTerms;

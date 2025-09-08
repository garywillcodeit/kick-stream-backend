const { isValidObjectId } = require("mongoose");
const Comment = require("../../models/comment.model");
const { getUserAvatarUrl } = require("../aws/get_avatar_signed_url.service");

const loadComments = async (data) => {
  let { userId, $match, $limit } = data;

  userId = isValidObjectId(userId) ? userId : undefined;

  const input = [
    {
      $lookup: {
        from: "commentlikes",
        localField: "_id",
        foreignField: "commentId",
        as: "commentlikes",
      },
    },
    {
      $lookup: {
        from: "users",
        localField: "userId",
        foreignField: "_id",
        as: "user",
      },
    },
    {
      $lookup: {
        from: "reports",
        localField: "_id",
        foreignField: "commentId",
        as: "reports",
      },
    },
    {
      $addFields: {
        likeCount: { $size: "$commentlikes" },
        username: { $arrayElemAt: ["$user.username", 0] },
        avatar: { $arrayElemAt: ["$user.avatar", 0] },
        userId: { $arrayElemAt: ["$user._id", 0] },
        commentFromThisUser: { $eq: ["$userId", { $toObjectId: userId }] },
        isLiked: {
          $toBool: {
            $size: {
              $filter: {
                input: "$commentlikes",
                as: "comment",
                cond: {
                  $eq: ["$userId", { $toObjectId: userId }],
                },
              },
            },
          },
        },
        isReportedByUser: {
          $gte: [
            {
              $size: {
                $filter: {
                  input: "$reports",
                  as: "report",
                  cond: {
                    $eq: ["$$report.reportedBy", { $toObjectId: userId }],
                  },
                },
              },
            },
            1,
          ],
        },
      },
    },

    {
      $project: {
        username: 1,
        avatar: 1,
        unloggedUserId: 1,
        comment: 1,
        likeCount: 1,
        isReportedByUser: 1,
        commentFromThisUser: 1,
        isLiked: 1,
      },
    },
  ];

  if ($limit) input.unshift({ $limit });
  if ($match) {
    input.unshift({ $match });
  }

  let comments = await Comment.aggregate(input);

  comments = comments.map((item) => {
    if (item?.avatar?.path) {
      item.avatarUrls = getUserAvatarUrl(item);
    }

    delete item.avatar;
    return item;
  });

  return comments;
};

module.exports = loadComments;

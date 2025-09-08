const Content = require("../../models/content.model");
const getThumbnailUrls = require("../../utils/features/get_thumbnail_urls");
const idToObjectId = require("../../utils/features/id_to_objectid");
const { getUserAvatarUrl } = require("../aws/get_avatar_signed_url.service");
const getCloudfrontSignedUrl = require("../aws/get_signed_url.service");

const loadContent = async (filters) => {
  let {
    userId,
    unloggedUserId,
    $sample,
    excludedIds = [],
    $sort,
    $match = {},
    $limit,
  } = filters;

  try {
    excludedIds = idToObjectId(excludedIds);

    const input = [
      {
        $lookup: {
          from: "users",
          localField: "userId",
          foreignField: "_id",
          as: "user",
        },
      },
      {
        $unwind: "$user",
      },

      {
        $lookup: {
          from: "categories",
          localField: "categories",
          foreignField: "_id",
          as: "categories",
        },
      },
      {
        $lookup: {
          from: "follows",
          localField: "userId",
          foreignField: "followedId",
          as: "follows",
        },
      },
      {
        $lookup: {
          from: "contentlikes",
          localField: "_id",
          foreignField: "contentId",
          as: "contentlikes",
        },
      },
      {
        $lookup: {
          from: "comments",
          localField: "_id",
          foreignField: "contentId",
          as: "comments",
        },
      },
      {
        $lookup: {
          from: "contentviews",
          localField: "_id",
          foreignField: "contentId",
          as: "contentviews",
        },
      },
      // {
      //   $lookup: {
      //     from: "dislikes",
      //     localField: "_id",
      //     foreignField: "contentId",
      //     as: "dislikes",
      //   },
      // },

      {
        $addFields: {
          likeCount: { $size: "$contentlikes" },
          views: { $size: "$contentviews" },
          // isDisliked: { $gt: [{ $size: "$dislikes" }, 0] },
          "user.isFollowed": {
            $gt: [
              {
                $size: {
                  $filter: {
                    input: "$follows",
                    as: "follow",
                    cond: {
                      $eq: ["$$follow.followerId", { $toObjectId: userId }],
                    },
                  },
                },
              },
              0,
            ],
          },
          commentCount: {
            $size: {
              $filter: {
                input: "$comments",
                as: "comment",
                cond: {
                  $eq: [{ $ifNull: ["$$comment.deletedAt", null] }, null],
                },
              },
            },
          },
        },
      },
      {
        $project: {
          categories: 1,
          likeCount: 1,
          commentCount: 1,
          contentlikes: 1,
          views: 1,
          user: {
            isFollowed: 1,
            avatar: 1,
            username: 1,
          },
          title: 1,
          status: 1,
          description: 1,
          videoPath: 1,
          thumbnails: 1,
          slug: 1,
          createdAt: 1,
        },
      },
    ];

    if ($sample) input.unshift({ $sample });
    if ($limit) input.unshift({ $limit });
    if ($sort) input.unshift({ $sort });

    if (!$match._id) {
      $match._id = { $nin: excludedIds };
    }

    $match.$or = [
      { isAccountSuspended: false },
      { isAccountSuspended: { $exists: false } },
    ];

    input.unshift({ $match });

    let contents = await Content.aggregate(input);

    contents = contents.map((item, index) => {
      if (item?.user?.avatar) {
        item.user.avatarUrls = getUserAvatarUrl(item.user);
        delete item.user.avatar;
      }

      item.isLiked = false;
      item.type = "video";

      if (userId || unloggedUserId) {
        item.contentlikes.forEach((like) => {
          if (like.userId && like.userId.toString() === userId)
            item.isLiked = true;
          else if (
            like.unloggedUserId &&
            like.unloggedUserId === unloggedUserId
          )
            item.isLiked = true;
        });
      }

      item.videoUrl = getCloudfrontSignedUrl(item.videoPath);
      item.thumbnails = getThumbnailUrls(item.thumbnails, "original");

      delete item.videoPath;
      delete item.contentlikes;
      return item;
    });

    return contents;
  } catch (error) {
    throw new Error(error);
  }
};

module.exports = loadContent;

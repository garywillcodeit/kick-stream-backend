const contentAllowStatus = require("../../features/content_allow_status");

const contentProcessAlias = (profileId, userId, unloggedUserId) => {
  return [
    {
      $set: {
        contents: {
          $sortArray: {
            input: "$contents",
            sortBy: { createdAt: -1 },
          },
        },
      },
    },
    {
      $set: {
        contents: {
          $filter: {
            input: "$contents",
            as: "ctn",
            cond: {
              if: {
                $in: ["$$ctn.status", contentAllowStatus(profileId, userId)],
              },
              then: true,
              else: false,
            },
          },
        },
      },
    },
    {
      $set: {
        contents: { $slice: ["$contents", 20] },
      },
    },
    {
      $set: {
        contents: {
          $map: {
            input: "$contents",
            as: "content",
            in: {
              _id: "$$content._id",
              slug: "$$content.slug",
              thumbnails: "$$content.thumbnails",
              status: "$$content.status",
              likeCount: {
                $size: {
                  $filter: {
                    input: "$contentlikes",
                    as: "like",
                    cond: { $eq: ["$$like.contentId", "$$content._id"] },
                  },
                },
              },
              isLiked: {
                $gt: [
                  {
                    $size: {
                      $filter: {
                        input: "$contentlikes",
                        as: "like",
                        cond: {
                          $and: [
                            {
                              $eq: ["$$like.contentId", "$$content._id"],
                            },
                            {
                              $or: [
                                {
                                  $eq: [
                                    "$$like.userId",
                                    { $toObjectId: userId },
                                  ],
                                },
                                {
                                  $eq: [
                                    "$$like.unloggedUserId",
                                    unloggedUserId,
                                  ],
                                },
                              ],
                            },
                          ],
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
                      $eq: ["$$comment.contentId", "$$content._id"],
                    },
                  },
                },
              },
            },
          },
        },
      },
    },
  ];
};

module.exports = contentProcessAlias;

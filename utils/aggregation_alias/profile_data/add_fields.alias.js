const addFieldsAlias = (userId) => {
  return {
    $addFields: {
      isFollowed: {
        $gt: [
          {
            $size: {
              $filter: {
                input: "$followers",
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
      profileLikesCount: { $size: "$contentlikes" },
      profileCommentsCount: { $size: "$comments" },
      profileViewsCount: { $size: "$contentviews" },
      followerCount: { $size: "$followers" },
      followingCount: { $size: "$following" },
      contentCount: {
        $size: {
          $filter: {
            input: "$contents",
            as: "ctn",
            cond: {
              $eq: ["$$ctn.status", "validated"],
            },
          },
        },
      },
    },
  };
};

module.exports = addFieldsAlias;

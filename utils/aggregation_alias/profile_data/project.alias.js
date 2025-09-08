const projectAlias = {
  $project: {
    _id: 0,
    username: 1,
    avatar: { path: 1 },
    description: 1,
    profileViewsCount: 1,
    profileCommentsCount: 1,
    profileLikesCount: 1,
    social: 1,
    website: 1,
    contactEmail: 1,
    isTemporarySuspended: 1,
    isPermanentlySuspended: 1,
    contents: 1,
    followerCount: 1,
    followingCount: 1,
    isFollowed: 1,
    firstContents: 1,
    contents: 1,
    contentCount: 1,
    followers: 1,
  },
};

module.exports = projectAlias;

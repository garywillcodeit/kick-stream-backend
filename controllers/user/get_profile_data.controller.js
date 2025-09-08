const ProfileNotFoundError = require("../../errors/profile_not_found.error");
const SuspendedAccountPermError = require("../../errors/suspended_account_perm.error");
const SuspendedAccountTempError = require("../../errors/suspended_account_temp.error");
const User = require("../../models/user.model");
const {
  getUserAvatarUrl,
} = require("../../services/aws/get_avatar_signed_url.service");
const addFieldsAlias = require("../../utils/aggregation_alias/profile_data/add_fields.alias");
const commentLookupAlias = require("../../utils/aggregation_alias/profile_data/comment_lookup.alias");
const contentLookupAlias = require("../../utils/aggregation_alias/profile_data/content_lookup.alias");
const contentProcessAlias = require("../../utils/aggregation_alias/profile_data/content_process_alias");
const contentViewsLookupAlias = require("../../utils/aggregation_alias/profile_data/content_views_lookup.alias");
const followLookupAlias = require("../../utils/aggregation_alias/profile_data/follow_lookup.alias");
const likeLookupAlias = require("../../utils/aggregation_alias/profile_data/like_lookup.alias");
const projectAlias = require("../../utils/aggregation_alias/profile_data/project.alias");
const getThumbnailUrls = require("../../utils/features/get_thumbnail_urls");
const responseManager = require("../../utils/features/response_manager");

const getProfileDataCtrl = async (req, res) => {
  const { userId, unloggedUserId } = req;
  let { username } = req.params;

  username = username.replace("@", "");

  try {
    let user = await User.findOne({ username })
      .select("isTemporarySuspended isPermanentlySuspended")
      .lean();

    let isCurrentUser = userId === user._id.toString();

    if (!user) {
      throw new ProfileNotFoundError();
    } else if (user.isTemporarySuspended) {
      throw new SuspendedAccountTempError({ isCurrentUser });
    } else if (user.isPermanentlySuspended) {
      throw new SuspendedAccountPermError({ isCurrentUser });
    }

    let profile = await User.aggregate([
      {
        $match: { username },
      },
      contentLookupAlias,
      commentLookupAlias("comments._id"),
      likeLookupAlias("contentlikes._id"),
      followLookupAlias("followedId", "followers"),
      followLookupAlias("followerId", "following"),
      likeLookupAlias("contents._id"),
      commentLookupAlias("contents._id"),
      contentViewsLookupAlias,
      addFieldsAlias(userId),
      ...contentProcessAlias(user._id, userId, unloggedUserId),
      projectAlias,
    ]);

    profile = profile[0];

    if (profile?.avatar?.path) {
      profile.avatarUrls = getUserAvatarUrl(profile);
      delete profile.avatar;
    }

    if (profile?.contents.length) {
      profile.contents = profile.contents.map((e) => {
        e.thumbnails = getThumbnailUrls(e.thumbnails, "original");
        return e;
      });
    }

    res.status(200).json(profile);
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = getProfileDataCtrl;

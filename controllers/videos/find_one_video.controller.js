const responseManager = require("../../utils/features/response_manager");
const Content = require("../../models/content.model");
const getCloudfrontSignedUrl = require("../../services/aws/get_signed_url.service");
const ContentView = require("../../models/content_view.model");
const ContentLike = require("../../models/content_like.model");
const Comment = require("../../models/comment.model");
const Follow = require("../../models/follow.model");
const Error404 = require("../../errors/error_404.error");
const {
  getUserAvatarUrl,
} = require("../../services/aws/get_avatar_signed_url.service");

const findOneVideoCtrl = async (req, res) => {
  const { id } = req.params;

  try {
    let video = await Content.findOne({
      _id: id,
      status: { $nin: ["permanently-rejected", "deleted"] },
    })
      .populate([
        {
          path: "categories",
          select: "name",
        },
        {
          path: "userId",
          select: "username email avatar",
        },
      ])
      .lean();

    if (!video) {
      throw new Error404("This video does not exist.");
    }

    const promises = [
      ContentView.countDocuments({ contentId: id }),
      ContentLike.countDocuments({ contentId: id }),
      Comment.countDocuments({ contentId: id }),
    ];

    promises.push(Follow.countDocuments({ followedId: video.userId }));
    promises.push(Follow.countDocuments({ followerId: video.userId }));

    let [views, likes, comments, followers, following] = await Promise.all(
      promises
    );

    if (video.videoPath) {
      video.videoUrl = getCloudfrontSignedUrl(video.videoPath);
    } else if (video.tmpVideoPath && video.isScanned && !video.isInfected) {
      video.videoUrl = getCloudfrontSignedUrl(video.tmpVideoPath, true);
    }

    video.userId.avatarUrls = getUserAvatarUrl(video.userId);

    video.user = video.userId;
    delete video.userId;
    video.viewCount = views;
    video.likeCount = likes;
    video.commentCount = comments;
    video.followersCount = followers;
    video.followingCount = video.userId ? following : 0;

    res.status(200).json(video);
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = findOneVideoCtrl;

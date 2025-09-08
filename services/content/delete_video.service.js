const { isValidObjectId } = require("mongoose");
const Error404 = require("../../errors/error_404.error");
const Comment = require("../../models/comment.model");
const CommentLike = require("../../models/comment_like.model");
const Content = require("../../models/content.model");
const ContentLike = require("../../models/content_like.model");
const ContentView = require("../../models/content_view.model");
const Dislike = require("../../models/dislike.model");
const getAllAWSKeys = require("../../utils/features/get_all_aws_keys");
const deleteObjectAWS = require("../aws/delete_object.service");
const UnauthorizedAccessError = require("../../errors/unauthorized_access.error");

const deleteVideoSrvc = async (id, userId) => {
  if (!isValidObjectId(id)) {
    throw new Error404("This video does not exist.");
  }

  if (!userId) {
    throw new UnauthorizedAccessError();
  }

  const video = await Content.findOne({ _id: id, userId }).populate({
    path: "userId",
    select: "username",
  });

  if (!video) {
    throw new Error404("This video does not exist.");
  }

  if (video.status === "processing") {
    throw new Error(
      "This video is being processed. Please, retry in a few seconds."
    );
  }

  let data = {
    userId: video.userId.toString(),
    status: "deleted",
    slug: video.slug,
    deletedAt: Date.now(),
    createdAt: video.createdAt,
    updatedAt: video.updatedAt,
  };

  const awsKeys = getAllAWSKeys({ content: video });

  let promises = [
    Content.replaceOne({ _id: id }, data),
    CommentLike.deleteMany({ contentId: id }),
    Comment.deleteMany({ contentId: id }),
    ContentLike.deleteMany({ contentId: id }),
    ContentView.deleteMany({ contentId: id }),
    Dislike.deleteMany({ contentId: id }),
    deleteObjectAWS(awsKeys),
  ];

  await Promise.all(promises);
};

module.exports = deleteVideoSrvc;

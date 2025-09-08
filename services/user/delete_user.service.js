const Comment = require("../../models/comment.model");
const CommentLike = require("../../models/comment_like.model");
const Content = require("../../models/content.model");
const ContentLike = require("../../models/content_like.model");
const Dislike = require("../../models/dislike.model");
const Follow = require("../../models/follow.model");
const Scoring = require("../../models/scoring.model");
const Ticket = require("../../models/ticket.model");
const User = require("../../models/user.model");
const Visit = require("../../models/visit.model");
const getAllAWSKeys = require("../../utils/features/get_all_aws_keys");
const deleteObjectAWS = require("../aws/delete_object.service");

const deleteUserService = async (id) => {
  const user = await User.findById(id).lean();

  if (!user) {
    throw new Error("This user does not exist.");
  }

  const contents = await Content.find({ userId: id })
    .select("videoPath tmpVideoPath thumbnails")
    .lean();

  const awsKeys = getAllAWSKeys({ user, contents });

  await Promise.all([
    User.deleteOne({ _id: id }),
    Content.deleteMany({ userId: id }),
    Comment.deleteMany({ userId: id }),
    ContentLike.deleteMany({ userId: id }),
    CommentLike.deleteMany({ userId: id }),
    Scoring.deleteMany({ userId: id }),
    Dislike.deleteMany({ userId: id }),
    Ticket.deleteMany({ userId: id }),
    Visit.deleteMany({ userId: id }),
    Follow.deleteMany({ $or: [{ followedId: id }, { followerId: id }] }),
    deleteObjectAWS(awsKeys),
  ]);
};

module.exports = deleteUserService;

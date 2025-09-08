const UserNotFoundError = require("../../errors/user_not_found.error");
const Comment = require("../../models/comment.model");
const CommentLike = require("../../models/comment_like.model");
const Content = require("../../models/content.model");
const ContentLike = require("../../models/content_like.model");
const Dislike = require("../../models/dislike.model");
const Follow = require("../../models/follow.model");
const Report = require("../../models/report.model");
const Scoring = require("../../models/scoring.model");
const Ticket = require("../../models/ticket.model");
const User = require("../../models/user.model");
const Visit = require("../../models/visit.model");
const Warning = require("../../models/warning.model");
const checkAccountStatus = require("../../utils/throw_suspended_account");
const { hashData } = require("../../utils/encryption/hashing");
const getAllAWSKeys = require("../../utils/features/get_all_aws_keys");
const deleteObjectAWS = require("../aws/delete_object.service");
const suspendPermanentlyEmailSender = require("../mail/suspend_permanently_sender.email");

const suspendAccountPermanently = async (userId, adminId) => {
  const user = await User.findById(userId).lean();

  if (!user) {
    throw new UserNotFoundError();
  }

  checkAccountStatus(user);

  const contents = await Content.find({ userId })
    .select("videoPath tmpVideoPath thumbnails")
    .lean();

  const awsKeys = getAllAWSKeys({ user, contents });
  const hashedEmail = await hashData(user.email);

  await Promise.all([
    Content.deleteMany({ userId }),
    User.replaceOne(
      { _id: userId },
      {
        username: user.username,
        email: hashedEmail,
        isPermanentlySuspended: true,
        suspendedAt: Date.now(),
        suspendedBy: adminId,
      }
    ),
    Comment.deleteMany({ userId }),
    ContentLike.deleteMany({ userId }),
    CommentLike.deleteMany({ userId }),
    Scoring.deleteMany({ userId }),
    Dislike.deleteMany({ userId }),
    Ticket.deleteMany({ userId }),
    Visit.deleteMany({ userId }),
    Report.deleteMany({ $or: [{ reportedBy: userId }, { profileId: userId }] }),
    Warning.deleteMany({ userId }),
    Follow.deleteMany({
      $or: [{ followedId: userId }, { followerId: userId }],
    }),
    deleteObjectAWS(awsKeys),
    suspendPermanentlyEmailSender(user),
  ]);
};

module.exports = suspendAccountPermanently;

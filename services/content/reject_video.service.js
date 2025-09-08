const ContentNotFoundError = require("../../errors/content_not_found.error");
const Error404 = require("../../errors/error_404.error");
const Content = require("../../models/content.model");
const User = require("../../models/user.model");
const getAllAWSKeys = require("../../utils/features/get_all_aws_keys");
const deleteObjectAWS = require("../aws/delete_object.service");
const videoRejectionEmailSender = require("../mail/video_rejection_sender.email");
const suspendAccountTemporary = require("../user/suspend_account_temporary.service");
const getRejectedCtnCount = require("./get_rejected_content.service");

let user;
let content;

const rejectVideoService = async (id, reason, adminId) => {
  content = await Content.findById(id).lean();

  if (!content) {
    throw new ContentNotFoundError();
  }

  user = await User.findById(content.userId.toString())
    .select("username email rejectionCount")
    .lean();

  if (!user) {
    throw new Error404("This video is not related to any user.");
  }

  const userId = content.userId.toString();

  const contentData = {
    userId,
    slug: content.slug,
    rejectedBy: adminId,
    status: "permanently-rejected",
    rejectedAt: Date.now(),
    adminRejectionReason: reason,
  };

  const awsKeys = getAllAWSKeys({ content });

  await Promise.all([
    Content.replaceOne({ _id: id }, contentData),
    deleteObjectAWS(awsKeys),
  ]);

  const rejectionCount = await getRejectedCtnCount(userId, 7);

  let msg = "";

  if (rejectionCount >= 10) {
    await suspendAccountTemporary(userId, adminId);
    msg = "The video has been deleted and the account has been suspended.";
  } else {
    const emailData = {
      ...user,
      ...content,
      reason,
    };

    await videoRejectionEmailSender(emailData);
    msg = "The video has been deleted.";
  }

  return msg;
};

module.exports = rejectVideoService;

const UserNotFoundError = require("../../errors/user_not_found.error");
const Content = require("../../models/content.model");
const Suspension = require("../../models/suspension.model");
const User = require("../../models/user.model");
const checkAccountStatus = require("../../utils/throw_suspended_account");
const suspendTemporaryEmailSender = require("../mail/suspend_temporary_sender.email");

const suspendAccountTemporary = async (userId, adminId) => {
  const user = await User.findById(userId).lean();

  if (!user) {
    throw new UserNotFoundError();
  }

  checkAccountStatus(user);

  const suspend = await Suspension.create({
    userId,
    suspendedAt: Date.now(),
    suspendedBy: adminId,
  });

  await Promise.all([
    Content.updateMany({ userId }, { isAccountSuspended: true }),
    User.updateOne(
      { _id: userId },
      {
        suspensionId: suspend._id.toString(),
        isTemporarySuspended: true,
      }
    ),
    suspendTemporaryEmailSender(user),
  ]);
};

module.exports = suspendAccountTemporary;

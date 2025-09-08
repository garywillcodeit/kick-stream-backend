const Content = require("../../models/content.model");
const Suspension = require("../../models/suspension.model");
const User = require("../../models/user.model");
const reactivateAccountEmailSender = require("../mail/reactivate_account_sender.email");

const reactivateUserSrvc = async (user, adminId) => {
  const userId = user._id.toString();
  const update = { reactivatedAt: Date.now() };

  if (!adminId) {
    update.autoReactivated = true;
  } else {
    update.reactivatedBy = adminId;
  }

  await Promise.all([
    Suspension.updateOne({ userId, reactivatedAt: { $exists: false } }, update),
    User.updateOne({ _id: userId }, { isTemporarySuspended: false }),
    Content.updateMany({ userId }, { isAccountSuspended: false }),
    reactivateAccountEmailSender(user),
  ]);
};

module.exports = reactivateUserSrvc;

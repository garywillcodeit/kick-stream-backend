const SuspendedAccountTempError = require("../../errors/suspended_account_temp.error");
const Suspension = require("../../models/suspension.model");
const reactivateUserSrvc = require("./reactivate_user.service");

const checkSuspendedAccount = async (user) => {
  if (user.isTemporarySuspended) {
    const suspension = await Suspension.findOne({
      userId: user._id.toString(),
      reactivatedBy: { $exists: false },
    });

    const suspDuration = 1000 * 60 * 60 * 24 * 14;
    const suspendedAt = Date.parse(suspension.suspendedAt);
    const suspEnd = suspendedAt + suspDuration;

    if (suspEnd <= Date.now()) {
      await reactivateUserSrvc(user);
    } else {
      throw new SuspendedAccountTempError();
    }
  }
};

module.exports = checkSuspendedAccount;

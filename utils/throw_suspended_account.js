const SuspendedAccountPermError = require("../errors/suspended_account_perm.error");
const SuspendedAccountTempError = require("../errors/suspended_account_temp.error");

const throwSuspendedAccount = (user) => {
  if (user.isPermanentlySuspended) {
    throw new SuspendedAccountPermError();
  } else if (user.isTemporarySuspended) {
    throw new SuspendedAccountTempError();
  }
};

module.exports = throwSuspendedAccount;

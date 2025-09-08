const AppError = require("./app.error");

class SuspendedAccountTempError extends AppError {
  constructor(customProps = {}) {
    super("This account has been temporary suspended.", 401);
    Object.assign(this, { ...customProps, isTempSuspended: true });
  }
}

module.exports = SuspendedAccountTempError;

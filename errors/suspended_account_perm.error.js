const AppError = require("./app.error");

class SuspendedAccountPermError extends AppError {
  constructor(
    message = "This account has been permanently suspended.",
    customProps = { isPermSuspended: true }
  ) {
    super(message, 401, customProps);
  }
}

module.exports = SuspendedAccountPermError;

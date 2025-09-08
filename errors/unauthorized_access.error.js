const AppError = require("./app.error");

class UnauthorizedAccessError extends AppError {
  constructor(
    message = "You are not authorized to access these resources.",
    customProps = { isUnauthorizedAccess: true }
  ) {
    super(message, 401, customProps);
  }
}

module.exports = UnauthorizedAccessError;

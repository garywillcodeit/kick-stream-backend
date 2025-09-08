const AppError = require("./app.error");

class ProfileNotFoundError extends AppError {
  constructor(
    message = "This profile does not exist.",
    customProps = { isProfileNotFound: true }
  ) {
    super(message, 404, customProps);
  }
}

module.exports = ProfileNotFoundError;

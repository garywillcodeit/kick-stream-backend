const AppError = require("./app.error");

class UserNotFoundError extends AppError {
  constructor(
    message = "This user does not exist.",
    customProps = { isUserNotFound: true }
  ) {
    super(message, 404, customProps);
  }
}

module.exports = UserNotFoundError;

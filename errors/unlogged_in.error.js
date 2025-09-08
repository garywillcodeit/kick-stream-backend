const AppError = require("./app.error");

class UnloggedInError extends AppError {
  constructor(
    message = "You are not logged in.",
    customProps = { isLoggedUser: false }
  ) {
    super(message, 401, customProps);
  }
}

module.exports = UnloggedInError;

const AppError = require("./app.error");

class AdminNotFoundError extends AppError {
  constructor(
    message = "This admin does not exist.",
    customProps = { isAdminNotFound: true }
  ) {
    super(message, 404, customProps);
  }
}

module.exports = AdminNotFoundError;

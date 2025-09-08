const AppError = require("./app.error");

class UploadLimitError extends AppError {
  constructor(
    message = "Only 3 uploads are authorized per 24 hours.",
    customProps = { isUploadLimitReached: true }
  ) {
    super(message, 401, customProps);
  }
}

module.exports = UploadLimitError;

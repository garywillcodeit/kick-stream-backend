const AppError = require("./app.error");

class MaliciousContentError extends AppError {
  constructor(
    message = "Malicious content detected.",
    customProps = { hasMaliciousContent: true }
  ) {
    super(message, 403, customProps);
  }
}

module.exports = MaliciousContentError;

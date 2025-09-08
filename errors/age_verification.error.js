const AppError = require("./app.error");

class AgeVerificationError extends AppError {
  constructor(
    message = "Age verification is required",
    customProps = { isAgeVerified: false }
  ) {
    super(message, 400, customProps);
  }
}

module.exports = AgeVerificationError;

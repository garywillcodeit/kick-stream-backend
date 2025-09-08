const AppError = require("./app.error");

class CredentialsError extends AppError {
  constructor(message = "Incorrect email or password.", customProps = {}) {
    super(message, 401, customProps);
  }
}

module.exports = CredentialsError;

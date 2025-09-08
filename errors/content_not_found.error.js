const AppError = require("./app.error");

class ContentNotFoundError extends AppError {
  constructor(message = "This content does not exist.", customProps = {}) {
    super(message, 404, customProps);
  }
}

module.exports = ContentNotFoundError;

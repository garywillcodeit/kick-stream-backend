const AppError = require("./app.error");

class ObjectIdError extends AppError {
  constructor(
    message = "There is a problem with an object id. Please, refresh.",
    customProps = { isAgeVerified: false }
  ) {
    super(message, 400, customProps);
  }
}

module.exports = ObjectIdError;

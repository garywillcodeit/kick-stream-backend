const AppError = require("./app.error");

class Error401 extends Error {
  constructor(message, customProp = {}) {
    super(message);
    this.code = 401;
    Object.assign(this, customProp);
    this.name = this.constructor.name;
  }
}

module.exports = Error401;

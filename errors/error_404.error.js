const AppError = require("./app.error");

class Error404 extends Error {
  constructor(message, customProp = {}) {
    super(message);
    this.code = 404;
    Object.assign(this, customProp);
    this.name = this.constructor.name;
  }
}

module.exports = Error404;

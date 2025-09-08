class AppError extends Error {
  constructor(message, code, customProp = {}) {
    super(message);
    this.code = code || 400;
    Object.assign(this, customProp);
    this.name = this.constructor.name;
  }
}

module.exports = AppError;

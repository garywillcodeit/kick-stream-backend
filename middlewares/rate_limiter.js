const { rateLimit } = require("express-rate-limit");

module.exports.navLimiter = rateLimit({
  windowMs: 1000 * 60 * 15,
  limit: 600,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: "Too many requests. Please, retry later.",
});

module.exports.emailLimiter = rateLimit({
  windowMs: 1000 * 60 * 15,
  limit: 10,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: "Too many email sent. Please, retry later.",
});

module.exports.signupLimiter = rateLimit({
  windowMs: 1000 * 60 * 5,
  limit: 10,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: "Too many requests. Please, retry later.",
});

module.exports.loginLimiter = rateLimit({
  windowMs: 1000 * 60 * 5,
  limit: 5,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: "Too many tries. Please, retry in a few moment.",
});

module.exports.adminLimiter = rateLimit({
  windowMs: 1000 * 60 * 5,
  limit: 10000,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: "Too many requests. Please, retry later.",
});

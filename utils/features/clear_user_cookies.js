const { clearCookOpts } = require("../data/cookie_options");

const clearUserCookies = (res) => {
  res.clearCookie("session_token", clearCookOpts);
};

module.exports = clearUserCookies;

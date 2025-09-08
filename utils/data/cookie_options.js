const cookieOptions = (days) => {
  let options = {
    httpOnly: true,
    sameSite: "Strict",
    secure: ["production", "test"].includes(process.env.NODE_ENV),
    path: "/",
    domain: process.env.COOKIE_DOMAIN,
  };

  if (days) {
    options.maxAge = 1000 * 60 * 60 * 24 * days;
  }

  return options;
};

const clearCookOpts = {
  path: "/",
  domain: process.env.COOKIE_DOMAIN,
};

module.exports = { cookieOptions, clearCookOpts };

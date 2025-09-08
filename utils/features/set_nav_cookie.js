const { cookieOptions } = require("../data/cookie_options");
const unloggedUserIdDefiner = require("./unlogged_user_id_definer");

const setNavCookie = (res, req) => {
  const id = unloggedUserIdDefiner();
  req.unloggedUserId = id;
  res.cookie("nav_token", id, cookieOptions(30));

  return id;
};

module.exports = setNavCookie;

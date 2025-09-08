const { cookieOptions } = require("../../utils/data/cookie_options");
const responseManager = require("../../utils/features/response_manager");

const setAgeCookie = async (req, res) => {
  try {
    res.cookie("verified_age", "true", cookieOptions());
    res.sendStatus(200);
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = setAgeCookie;

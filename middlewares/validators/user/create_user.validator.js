const { default: isEmail } = require("validator/lib/isEmail");
const isNull = require("../../../utils/validators/is_null");
const responseManager = require("../../../utils/features/response_manager");

const createUserValidator = async (req, res, next) => {
  let { email, username, adminRight } = req.body;
  try {
    if (isNull(email)) {
      throw new Error("You must define an email.");
    }

    if (!isEmail(email)) {
      throw new Error("The email format is incorrect.");
    }

    if (isNull(username)) {
      throw new Error("You must define a username.");
    }

    if (username.trim().length > 20) {
      throw new Error("The username's length can't exceed 20 characters long.");
    }

    if (username.trim().length < 3) {
      throw new Error(
        "The username's length can't be shorter than 3 characters long."
      );
    }

    if (adminRight === "yes") {
      adminRight = true;
    } else if (adminRight === "no") {
      adminRight = false;
    } else {
      throw new Error("You must define a correct admin right state.");
    }

    req.body = { username, email, adminRight };

    next();
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = createUserValidator;

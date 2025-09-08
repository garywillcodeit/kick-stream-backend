const { default: isEmail } = require("validator/lib/isEmail");
const isNull = require("../../utils/validators/is_null");
const responseManager = require("../../utils/features/response_manager");

const loginValidator = async (req, res, next) => {
  const { email, password } = req.body;
  try {
    if (isNull(email)) throw new Error("You must write your email address.");

    if (!isEmail(email)) throw new Error("This email is incorrect.");

    if (isNull(password)) throw new Error("You must write your password.");

    next();
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = loginValidator;

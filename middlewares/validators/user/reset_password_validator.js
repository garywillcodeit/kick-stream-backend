const { default: isEmail } = require("validator/lib/isEmail");
const responseManager = require("../../../utils/features/response_manager");

const resetPasswordReqValidator = async (req, res, next) => {
  const { email } = req.body;

  try {
    if (!isEmail(email)) throw new Error("This email is incorrect.");

    next();
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = resetPasswordReqValidator;

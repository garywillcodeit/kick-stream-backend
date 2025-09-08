const { hashData } = require("../../../utils/encryption/hashing");
const responseManager = require("../../../utils/features/response_manager");
const isNull = require("../../../utils/validators/is_null");

const resetPasswordConfValidator = async (req, res, next) => {
  let { password, confirmPassword } = req.body;

  try {
    if (isNull(password)) throw new Error("You must define a new password.");
    if (isNull(confirmPassword))
      throw new Error("You must confirm the new password.");

    if (password !== confirmPassword)
      throw new Error("Both password you wrote are different.");

    if (password.trim().length < 4)
      throw new Error("The password must be at least 4 characters long.");

    if (password.trim().length > 100)
      throw new Error("The password's length can't exceeds 100 characters.");

    password = await hashData(password);

    req.body = { password };

    next();
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = resetPasswordConfValidator;

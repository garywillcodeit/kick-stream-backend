const { unhashData, hashData } = require("../../../utils/encryption/hashing");
const responseManager = require("../../../utils/features/response_manager");
const isNull = require("../../../utils/validators/is_null");

const updatePasswordValidator = async (req, res, next) => {
  let { newPassword } = req.body;
  const { userData } = req;

  try {
    if (isNull(newPassword)) throw new Error("You must define a new password.");

    if (newPassword.trim().length < 4)
      throw new Error("The password must be at least 4 characters long.");

    if (newPassword.trim().length > 100)
      throw new Error("The password's length can't exceeds 100 characters.");

    const identicalPassword = await unhashData(newPassword, userData.password);

    if (identicalPassword)
      throw new Error(
        "The new password can't be identical to the current one."
      );

    req.body = { newPassword: await hashData(newPassword) };

    next();
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = updatePasswordValidator;

const { unhashData } = require("../../../utils/encryption/hashing");
const responseManager = require("../../../utils/features/response_manager");
const isNull = require("../../../utils/validators/is_null");

const checkPassword = async (req, res, next) => {
  const { password: receivedPassword } = req.body;
  const { password: currentPassword } = req.userData;
  try {
    if (isNull(receivedPassword)) {
      throw new Error("You must write a password.");
    }

    const isCorectPW = await unhashData(receivedPassword, currentPassword);

    if (!isCorectPW) throw new Error("The password is incorrect.");

    next();
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = checkPassword;

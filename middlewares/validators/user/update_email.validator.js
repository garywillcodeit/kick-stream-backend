const { default: isEmail } = require("validator/lib/isEmail");
const User = require("../../../models/user.model");
const isNull = require("../../../utils/validators/is_null");
const responseManager = require("../../../utils/features/response_manager");

const updateEmailValidator = async (req, res, next) => {
  const { newEmail } = req.body;
  const { userId } = req;
  const { lastEmailUpdate, email } = req.userData;

  try {
    if (
      lastEmailUpdate &&
      lastEmailUpdate.getTime() + 1000 * 60 * 60 * 24 > Date.now()
    ) {
      throw new Error("You have reached the daily email update limit.");
    }

    if (isNull(newEmail)) throw new Error("You must write a new email.");

    if (!isEmail(newEmail))
      throw new Error("The new email's format is incorrect.");

    if (newEmail === email) {
      throw new Error("The new email and the current one can't be the same.");
    }

    const existingEmail = await User.findOne({
      email: newEmail,
      _id: { $ne: userId },
    });

    if (existingEmail) throw new Error("This email is already used.");

    req.body = { newEmail };
    req.updateType = "email";

    next();
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = updateEmailValidator;

const User = require("../../models/user.model");
const accountVerificationEmailSender = require("../../services/mail/account_verification.email");
const checkPermSuspendedEmail = require("../../services/user/check_perm_suspended_email");
const unloggedToLoggedUser = require("../../services/user/unlogged_to_logged_user.service");
const { hashData } = require("../../utils/encryption/hashing");
const responseManager = require("../../utils/features/response_manager");
const usernameDefiner = require("../../utils/features/username_definer");

const signUpController = async (req, res) => {
  const { email, password, termsAcceptance, dateOfBirth } = req.body;
  try {
    await checkPermSuspendedEmail(email);

    const cryptedPassword = await hashData(password);

    let user = await User.create({
      email,
      password: cryptedPassword,
      username: usernameDefiner(),
      verifiedAccount: false,
      termsAcceptance,
      dateOfBirth,
    });

    user = user.toObject();
    req.userData = user;

    await Promise.all([
      accountVerificationEmailSender(user),
      unloggedToLoggedUser(req),
    ]);

    res.status(201).json({
      msg: "Your account has been succesfully created.",
    });
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = signUpController;

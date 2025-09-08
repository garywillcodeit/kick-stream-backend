const responseManager = require("../../utils/features/response_manager");
const UnauthorizedAccessError = require("../../errors/unauthorized_access.error");
const User = require("../../models/user.model");
const throwSuspendedAccount = require("../../utils/throw_suspended_account");

const requiredAuth = async (req, res, next) => {
  const { session_token } = req.cookies;

  try {
    if (!session_token) {
      throw new UnauthorizedAccessError();
    }

    const user = await User.verifyToken(session_token);

    if (!user) {
      throw new UnauthorizedAccessError();
    }

    throwSuspendedAccount(user);

    req.userId = user._id.toString();
    req.userData = user.toObject();

    next();
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = requiredAuth;

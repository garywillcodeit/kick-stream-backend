const AgeVerificationError = require("../../errors/age_verification.error");
const AppError = require("../../errors/app.error");
const ContentNotFoundError = require("../../errors/content_not_found.error");
const CredentialsError = require("../../errors/credentials.error");
const Error401 = require("../../errors/error_401.error");
const Error404 = require("../../errors/error_404.error");
const MaliciousContentError = require("../../errors/malicious_content.error");
const SuspendedAccountPermError = require("../../errors/suspended_account_perm.error");
const SuspendedAccountTempError = require("../../errors/suspended_account_temp.error");
const UnauthorizedAccessError = require("../../errors/unauthorized_access.error");
const UnloggedInError = require("../../errors/unlogged_in.error");
const UserNotFoundError = require("../../errors/user_not_found.error");
const { clearCookOpts } = require("../data/cookie_options");
const setNavCookie = require("./set_nav_cookie");
const jwt = require("jsonwebtoken");

const errorsTypes = [
  AgeVerificationError,
  AppError,
  ContentNotFoundError,
  CredentialsError,
  Error401,
  Error404,
  SuspendedAccountPermError,
  SuspendedAccountTempError,
  UnauthorizedAccessError,
  UnloggedInError,
  UserNotFoundError,
  MaliciousContentError,
];

const responseManager = (req, res, error) => {
  let response = {};

  if (["development", "test"].includes(process.env.NODE_ENV)) {
    console.log(error);
  }

  if (errorsTypes.some((type) => error instanceof type)) {
    if (
      error instanceof MaliciousContentError ||
      error instanceof SuspendedAccountPermError ||
      error instanceof SuspendedAccountTempError ||
      error instanceof UnauthorizedAccessError ||
      error instanceof CredentialsError
    ) {
      res.clearCookie("session_token", clearCookOpts);
      if (!req.cookies.nav_token) {
        setNavCookie(res, req);
      }
    }
    response = { ...error, msg: error.message };
  } else if (
    error instanceof jwt.TokenExpiredError ||
    error instanceof jwt.JsonWebTokenError ||
    error instanceof jwt.NotBeforeError
  ) {
    response = { ...error, msg: "Invalid session token." };
    res.clearCookie("session_token", clearCookOpts);
  } else if (error?.response?.data?.msg) {
    response = { msg: error.response.data.msg };
  } else if (error?.response?.data && typeof error.response.data === "string") {
    response = { msg: error?.response.data };
  } else if (error?.message && typeof error.message === "string") {
    response = { msg: error?.message };
  } else if (error && typeof error === "string") {
    response = { msg: error };
  } else {
    response = { msg: "Unknown error found." };
  }

  res.status(error?.code || 400).json(response);
};

module.exports = responseManager;

const authCharsForValidationCode = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

const usernameAuthChars = "abcdefghijklmnopqrstuvwxyz0123456789_.";
const usernameUnauthWords = [
  "admin",
  "webmaster",
  "web-master",
  "kick stream",
  "kickstream",
  "kick-stream",
];

module.exports = {
  authCharsForValidationCode,
  usernameAuthChars,
  usernameUnauthWords,
};

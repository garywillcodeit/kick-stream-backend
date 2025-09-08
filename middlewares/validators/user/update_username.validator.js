const Error401 = require("../../../errors/error_401.error");
const User = require("../../../models/user.model");
const {
  usernameAuthChars,
  usernameUnauthWords,
} = require("../../../utils/data/characters");
const responseManager = require("../../../utils/features/response_manager");
const isNull = require("../../../utils/validators/is_null");
const xssProtection = require("../../security/xss_attack.middleware");

const updateUsernameValidator = async (req, res, next) => {
  const { userId, userData } = req;
  const { lastUsernameUpdate, username } = req.userData;
  let { newUsername } = req.body;

  try {
    if (
      lastUsernameUpdate &&
      lastUsernameUpdate.getTime() + 1000 * 60 * 60 * 24 > Date.now()
    ) {
      throw new Error401("You have reached the daily username update limit.");
    }

    if (isNull(newUsername)) {
      throw new Error("You must write a username.");
    }

    // XSS ATTACK PROTECTION
    xssProtection(newUsername);

    newUsername = newUsername.trim().toLowerCase();

    if (newUsername === username) {
      throw new Error(
        "The new username and the current one can't be the same."
      );
    }

    if (newUsername.length > 20) {
      throw new Error("The username's length can't exceed 20 characters long.");
    } else if (newUsername.length < 3) {
      throw new Error(
        "The username's length can't be shorter than 3 characters long."
      );
    }

    if (newUsername.endsWith(".")) {
      throw new Error("The username can't end with a period '.'");
    } else if (newUsername.startsWith(".")) {
      throw new Error("The username can't start with a period '.'");
    }

    for (let char of newUsername) {
      if (!usernameAuthChars.includes(char))
        throw new Error(
          "Only lower case letters, digits, underscores and periods, are authorized."
        );
    }

    for (let word of usernameUnauthWords) {
      if (newUsername.includes(word))
        throw new Error(`Your username can't contains "${word}" in it.`);
    }

    const isUsername = await User.findOne({
      username: newUsername,
      _id: { $ne: userId },
    });

    if (isUsername) throw new Error("This username is not available.");

    req.body = {
      username: newUsername.toLowerCase(),
      lastUsernameUpdate: Date.now(),
    };
    req.resMsg = "Your username has been updated.";
    req.updateType = "username";

    next();
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = updateUsernameValidator;

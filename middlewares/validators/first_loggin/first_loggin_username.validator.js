const {
  usernameAuthChars,
  usernameUnauthWords,
} = require("../../../utils/data/characters");
const responseManager = require("../../../utils/features/response_manager");
const isNull = require("../../../utils/validators/is_null");

const firstLogUsernameValidator = (req, res, next) => {
  const { username } = req.body;

  try {
    if (isNull(username)) {
      throw new Error("You msut define a username.");
    }

    if (username.length > 20) {
      throw new Error("The username's length can't exceed 20 characters long.");
    } else if (username.length < 3) {
      throw new Error(
        "The username's length can't be shorter than 3 characters long."
      );
    }

    if (username.endsWith(".")) {
      throw new Error("The username can't end with a period '.'");
    } else if (username.startsWith(".")) {
      throw new Error("The username can't start with a period '.'");
    }

    for (let char of username) {
      if (!usernameAuthChars.includes(char))
        throw new Error(
          "Only lower case letters, digits, underscores and periods, are authorized."
        );
    }

    for (let word of usernameUnauthWords) {
      if (username.includes(word))
        throw new Error(`Your username can't contains "${word}" in it.`);
    }

    next();
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = firstLogUsernameValidator;

const { authCharsForValidationCode } = require("../data/characters");
const getRandomIndex = require("./get_random_index");

const generateCode = (len) => {
  let code = "";

  for (let i = 0; i < len; i++) {
    code += getRandomIndex(authCharsForValidationCode);
  }

  return code;
};

module.exports = generateCode;

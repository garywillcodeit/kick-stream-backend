const bcrypt = require("bcrypt");
const saltRound = 10;

module.exports.hashData = async (data) => {
  try {
    const salt = await bcrypt.genSalt(saltRound);

    return await bcrypt.hash(data, salt);
  } catch (error) {
    throw new Error(error);
  }
};

module.exports.unhashData = async (data, hash) => {
  try {
    return await bcrypt.compare(data, hash);
  } catch (error) {
    throw new Error(error);
  }
};

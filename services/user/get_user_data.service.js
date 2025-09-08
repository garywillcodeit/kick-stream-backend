const User = require("../../models/user.model");

const getUserData = async (filter) => {
  try {
    return await User.findOne(filter).lean();
  } catch (error) {
    throw new Error(error);
  }
};

module.exports = getUserData;

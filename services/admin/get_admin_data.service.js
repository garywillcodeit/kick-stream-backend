const Admin = require("../../models/admin.model");
const User = require("../../models/user.model");

const getAdminData = async (filter) => {
  try {
    return await Admin.findOne(filter).lean();
  } catch (error) {
    throw new Error(error);
  }
};

module.exports = getAdminData;

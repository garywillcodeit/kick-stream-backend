const Admin = require("../../models/admin.model");
const responseManager = require("../../utils/features/response_manager");

const findAllAdminsCtrl = async (req, res) => {
  try {
    const admins = await Admin.find().select("username");

    res.status(200).json(admins);
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = findAllAdminsCtrl;

const { isValidObjectId } = require("mongoose");
const { decryptData } = require("../../utils/encryption/encryption");
const { clearCookOpts } = require("../../utils/data/cookie_options");
const getAdminData = require("../../services/admin/get_admin_data.service");
const responseManager = require("../../utils/features/response_manager");
const UnauthorizedAccessError = require("../../errors/unauthorized_access.error");

const requiredAdmin = async (req, res, next) => {
  const { admin_session_token } = req.cookies;
  const cryptedId = admin_session_token;
  try {
    if (!cryptedId) {
      throw new UnauthorizedAccessError();
    }

    const adminId = decryptData(cryptedId);

    if (!isValidObjectId(adminId)) {
      throw new UnauthorizedAccessError();
    }

    const admin = await getAdminData({ _id: adminId });

    if (!admin || !admin.adminRight) {
      throw new UnauthorizedAccessError();
    }

    req.adminId = admin._id.toString();
    req.adminData = admin;

    next();
  } catch (error) {
    res.clearCookie("admin_session_token", clearCookOpts);
    responseManager(req, res, error);
  }
};

module.exports = requiredAdmin;

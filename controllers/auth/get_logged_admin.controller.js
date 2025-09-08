const { isValidObjectId } = require("mongoose");
const {
  decryptData,
  encryptData,
} = require("../../utils/encryption/encryption");
const {
  clearCookOpts,
  cookieOptions,
} = require("../../utils/data/cookie_options");
const getAdminData = require("../../services/admin/get_admin_data.service");
const responseManager = require("../../utils/features/response_manager");
const UnauthorizedAccessError = require("../../errors/unauthorized_access.error");
const {
  getUserAvatarUrl,
} = require("../../services/aws/get_avatar_signed_url.service");

const getLoggedAdmin = async (req, res) => {
  const { admin_session_token } = req.cookies;

  try {
    if (!admin_session_token) {
      throw new UnauthorizedAccessError();
    }

    const adminId = decryptData(admin_session_token);

    if (!isValidObjectId(adminId)) {
      throw new UnauthorizedAccessError();
    }

    const admin = await getAdminData({ _id: adminId });

    if (!admin || !admin.adminRight) {
      throw new UnauthorizedAccessError();
    }
    const cookie = encryptData(admin._id.toString());
    res.cookie("admin_session_token", cookie, cookieOptions(1));

    const avatarUrls = getUserAvatarUrl(admin);

    delete admin._id;
    delete admin.password;
    delete admin.adminRight;
    delete admin.avatar;

    res.status(200).json({ ...admin, avatarUrls, isLogged: true });
  } catch (error) {
    res.clearCookie("admin_session_token", clearCookOpts);
    responseManager(req, res, error);
  }
};

module.exports = getLoggedAdmin;

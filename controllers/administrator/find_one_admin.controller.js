const Admin = require("../../models/admin.model");
const {
  getUserAvatarUrl,
} = require("../../services/aws/get_avatar_signed_url.service");
const responseManager = require("../../utils/features/response_manager");

const findOneAdminCtrl = async (req, res) => {
  const { id } = req.params;

  try {
    const admin = await Admin.findById(id).select("-password").lean();

    if (admin.avatar.path) {
      admin.avatarUrls = getUserAvatarUrl(admin.avatar);
    }

    res.status(200).json(admin);
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = findOneAdminCtrl;

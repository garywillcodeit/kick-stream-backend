const CredentialsError = require("../../errors/credentials.error");
const getAdminData = require("../../services/admin/get_admin_data.service");
const loginEmailSender = require("../../services/mail/login.email_sender");
const { cookieOptions } = require("../../utils/data/cookie_options");
const { encryptData } = require("../../utils/encryption/encryption");
const { unhashData } = require("../../utils/encryption/hashing");
const responseManager = require("../../utils/features/response_manager");
let msg = "Account verification needed.";

const adminLoginController = async (req, res) => {
  const { email, password } = req.body;
  try {
    const admin = await getAdminData({ email });

    if (!admin) {
      throw new CredentialsError();
    }

    const isCorrectPassword = await unhashData(password, admin.password);

    if (!isCorrectPassword) {
      throw new CredentialsError();
    }

    const cookie = encryptData(admin._id.toString());

    delete admin.password;
    delete admin._id;
    delete admin.adminRight;

    const adminData = { ...admin, isLogged: true, password: "" };
    msg = "You are connected.";

    await loginEmailSender(admin, req);

    res.cookie("admin_session_token", cookie, cookieOptions(1));
    res.status(200).json({
      msg: "You are logged in.",
      adminData,
    });
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = adminLoginController;

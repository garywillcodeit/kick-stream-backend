const contactUsEmail = require("../../services/mail/contact_us.email");
const responseManager = require("../../utils/features/response_manager");

const contactUsEmailCtrl = async (req, res) => {
  try {
    await contactUsEmail(req.body);

    res.status(200).json({ msg: "Your message has been successfully sent." });
  } catch (error) {
    responseManager(req, res, error);
  }
};
module.exports = contactUsEmailCtrl;

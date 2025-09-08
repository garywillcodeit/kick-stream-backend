const EmailDomain = require("../../models/email_domain.model");
const responseManager = require("../../utils/features/response_manager");

const deleteEmailDomainCtrl = async (req, res) => {
  const { domain } = req.params;
  try {
    await EmailDomain.deleteMany({ domain });

    res.status(200).json({ msg: "Domain sucessfully deleted!" });
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = deleteEmailDomainCtrl;

const AgeVerificationError = require("../../errors/age_verification.error");
const responseManager = require("../../utils/features/response_manager");

const ageCookieVerification = async (req, res) => {
  const { verified_age } = req.cookies;
  try {
    if (!verified_age) {
      throw new AgeVerificationError();
    }

    res.sendStatus(200);
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = ageCookieVerification;

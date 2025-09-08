const { default: isEmail } = require("validator/lib/isEmail");
const isNull = require("../../utils/validators/is_null");
const getUserData = require("../../services/user/get_user_data.service");
const getMinLegalBirthDate = require("../../utils/features/get_min_legal_bitrth_date");
const { isDate } = require("validator");
const EmailDomain = require("../../models/email_domain.model");
const setNavCookie = require("../../utils/features/set_nav_cookie");
const emailDomainWhiteList = require("../../utils/data/email_domain_white_list");
const responseManager = require("../../utils/features/response_manager");
const UnauthorizedAccessError = require("../../errors/unauthorized_access.error");

const signUpValidator = async (req, res, next) => {
  let { email, password, termsAcceptance, dateOfBirth } = req.body;
  let { nav_token } = req.cookies;

  try {
    if (isNull(email)) throw new Error("You must define an email address.");

    if (!isEmail(email)) throw new Error("This email is incorrect");

    let emailDomain = email.split("@")[1].toLowerCase();

    if (!emailDomainWhiteList.includes(emailDomain)) {
      if (!nav_token) {
        nav_token = setNavCookie(res, req);
      }
      const domain = await EmailDomain.findOne({
        unloggedUserId: nav_token,
        domain: emailDomain,
      });

      if (!domain) {
        await EmailDomain.create({
          unloggedUserId: nav_token,
          domain: emailDomain,
        });
      }
      throw new Error("This email domain is not authorized");
    }

    if (isNull(password)) throw new Error("You must define a password.");

    if (password.trim().length < 4)
      throw new Error("The password must be at least 4 characters long.");

    if (password.trim().length > 100)
      throw new Error("The password's length can't exceeds 100 characters.");

    const isUsedEmail = await getUserData({ email });

    if (isUsedEmail) throw new Error("This email is already used.");

    if (isNull(dateOfBirth))
      throw new Error("You must define your date of birth.");

    if (!isDate(new Date(dateOfBirth))) {
      throw new Error("The selected date of birth is incorrect.");
    }

    if (new Date(dateOfBirth) > getMinLegalBirthDate()) {
      throw new UnauthorizedAccessError();
    }

    if (!termsAcceptance)
      throw new Error(
        "You must accept the terms of use and the privacy policy."
      );

    req.body = {
      email,
      password,
      termsAcceptance,
      dateOfBirth: new Date(dateOfBirth),
    };

    next();
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = signUpValidator;

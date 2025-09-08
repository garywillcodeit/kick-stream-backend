const { default: isURL } = require("validator/lib/isURL");
const capitalize = require("../../../utils/features/capitalize");
const responseManager = require("../../../utils/features/response_manager");
const isNull = require("../../../utils/validators/is_null");
const xssProtection = require("../../security/xss_attack.middleware");
const { default: isEmail } = require("validator/lib/isEmail");

const updateContactValidator = async (req, res, next) => {
  let { social, website, contactEmail, description } = req.body;
  const body = { social: {}, contactEmail: "", website: "" };

  try {
    if (!isNull(description)) {
      if (description.trim().length > 100) {
        throw new Error(
          "The description can't be more than 200 characters long."
        );
      }

      xssProtection(description);
      body.description = description;
    }

    Object.entries(social).map(([key, value]) => {
      if (!isNull(value)) {
        if (value.trim().length > 100) {
          throw new Error(
            `The username for ${capitalize(key)} seems to be way too long.`
          );
        }

        xssProtection(value);
        body.social[key] = value;
      }
    });

    if (!isNull(website)) {
      if (website.trim().length > 100) {
        throw new Error("The website URL seems to be way too long.");
      }

      if (!isURL(website)) {
        throw new Error(`The website URL is incorrect.`);
      }

      xssProtection(website);
      body.website = website;
    }

    if (!isNull(contactEmail)) {
      if (contactEmail.trim().length > 100) {
        throw new Error(`The contact email seems to be way too long.`);
      }

      if (!isEmail(contactEmail)) {
        throw new Error(`The contact email is incorrect.`);
      }

      xssProtection(contactEmail);
      body.contactEmail = contactEmail;
    }

    req.body = body;
    req.resMsg = "Your profil has been sucessfully updated!";

    next();
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = updateContactValidator;

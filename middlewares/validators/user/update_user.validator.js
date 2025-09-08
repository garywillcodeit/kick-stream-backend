const { default: isURL } = require("validator/lib/isURL");
const capitalize = require("../../../utils/features/capitalize");
const responseManager = require("../../../utils/features/response_manager");
const isNull = require("../../../utils/validators/is_null");
const xssProtection = require("../../security/xss_attack.middleware");
const { default: isEmail } = require("validator/lib/isEmail");

const updateUserValidator = async (req, res, next) => {
  let { description, social, website, contactEmail, notifications } = req.body;
  const body = {
    description: "",
    social: {},
    contactEmail: "",
    website: "",
    notifications: {},
  };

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
        console.log(contactEmail);

        throw new Error(`The contact email is incorrect.`);
      }

      xssProtection(contactEmail);
      body.contactEmail = contactEmail;
    }

    Object.entries(notifications).map(([key, value]) => {
      if (typeof value !== "boolean") {
        throw new Error(
          `There is a problem with the ${capitalize(key)} state.`
        );
      }

      if (["login", "newsletter", "newComment", "newFollower"].includes(key)) {
        body.notifications[key] = value;
      }
    });

    req.body = body;
    req.resMsg = "Your profile data have been sucessfully updated!";

    next();
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = updateUserValidator;

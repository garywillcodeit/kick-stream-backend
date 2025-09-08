const { default: isEmail } = require("validator/lib/isEmail");
const isNull = require("../../../utils/validators/is_null");

const sendEmailValidator = async (req, res, next) => {
  const { userData } = req;
  let { name, email, selectSubject, otherSubject, body } = req.body;
  try {
    if (!userData) {
      if (isNull(name)) throw new Error("You must write your name.");

      if (name.trim().length > 100)
        throw new Error("The written name is too long (100 characters max).");

      if (isNull(email)) throw new Error("You must write your email.");

      if (!isEmail(email)) throw new Error("The email format is incorrect.");

      if (email.trim().length > 100)
        throw new Error("The email is too long (100 characters max).");
    }

    if (isNull(selectSubject)) throw new Error("You must select a subject.");

    if (selectSubject !== "other") {
      if (selectSubject.trim().length > 100) {
        throw new Error(
          "Problem found with the selected subject. Please, retry."
        );
      }

      otherSubject === null;
    } else {
      if (isNull(otherSubject)) throw new Error("You must specify a subject.");

      if (otherSubject.trim().length > 100) {
        throw new Error("The subject is too long (100 characters max).");
      }

      selectSubject === null;
    }

    if (isNull(body)) throw new Error("You must write a message.");

    if (body.trim().length > 1000)
      throw new Error("The message is too long (1000 characters max).");

    req.body = { name, email, subject: selectSubject || otherSubject, body };

    if (userData) {
      req.body.name = userData.username;
      req.body.email = userData.email;
    }

    next();
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = sendEmailValidator;

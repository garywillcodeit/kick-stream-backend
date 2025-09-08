const { isValidObjectId } = require("mongoose");
const responseManager = require("../../../utils/features/response_manager");
const isNull = require("../../../utils/validators/is_null");
const xssProtection = require("../../security/xss_attack.middleware");
const Content = require("../../../models/content.model");
const { default: isURL } = require("validator/lib/isURL");

const commentValidator = async (req, res, next) => {
  const { contentId } = req.params;
  let { comment } = req.body;

  try {
    if (!isValidObjectId(contentId)) {
      throw new Error("Problem found with the content. Please, retry.");
    }

    if (isNull(comment)) throw new Error("You must write a comment.");

    const content = await Content.findById(contentId);

    if (!content) throw new Error("This content does not exist.");

    comment = comment.trim();

    // XSS ATTACK PROTECTION
    xssProtection(comment);

    if (comment.length > 200) {
      throw new Error("Your comment's length can't exceed 200 characters.");
    }

    const containUrl = comment.split(" ").some((word) =>
      isURL(word, {
        protocols: ["http", "https"],
        require_protocol: false,
      })
    );

    if (containUrl) {
      throw new Error("URL are not allowed in the comments.");
    }

    req.body = { comment };

    next();
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = commentValidator;

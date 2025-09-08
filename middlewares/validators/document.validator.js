const Document = require("../../models/document.model");
const responseManager = require("../../utils/features/response_manager");
const slugify = require("../../utils/features/slugify");
const isNull = require("../../utils/validators/is_null");

const documentValidator = async (req, res, next) => {
  let { title, body, _id } = req.body;
  const { purpose } = req.query;

  try {
    if (isNull(title)) throw new Error("You must define a title.");

    if (title.length > 50)
      throw new Error("The title is too long (50 character max).");

    if (isNull(body))
      throw new Error("You must write something in the document's body.");

    const existingDoc = await Document.findOne({
      _id: { $ne: _id },
      title: { $regex: title, $options: "i" },
    });

    if (existingDoc) throw new Error("This document name already exists.");

    const slug = slugify(title);

    req.body = { title, slug };
    const updatedAt = Date.now();

    if (purpose === "draft") {
      req.body.draft = {
        body,
        updatedAt,
      };
      req.resMsg =
        req.method === "POST"
          ? "Draft succesfully saved."
          : "Draft succesfully updated.";
    } else if (purpose === "publish") {
      req.body.published = {
        body,
        updatedAt,
      };
      req.body.draft = {
        body,
        updatedAt,
      };

      req.resMsg =
        req.method === "POST"
          ? "Document succesfully published."
          : "Document succesfully updated.";
    }

    next();
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = documentValidator;

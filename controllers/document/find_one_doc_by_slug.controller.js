const Error404 = require("../../errors/error_404.error");
const Document = require("../../models/document.model");
const responseManager = require("../../utils/features/response_manager");

const findDocBySlugCtrl = async (req, res) => {
  const { slug } = req.params;
  try {
    if (!slug) {
      throw new Error404("This document does not exist.");
    }

    const document = await Document.findOne({ slug })
      .select("-_id title published")
      .lean();

    if (!document) {
      throw new Error404("This document does not exist.");
    }

    res.status(200).json({
      title: document.title,
      body: document.published.body,
      updatedAt: document.published.updatedAt,
    });
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = findDocBySlugCtrl;

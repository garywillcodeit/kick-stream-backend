const { isValidObjectId } = require("mongoose");
const Document = require("../../models/document.model");
const responseManager = require("../../utils/features/response_manager");
const Error404 = require("../../errors/error_404.error");

const updateDocController = async (req, res) => {
  const { body, resMsg } = req;
  const { id } = req.params;

  try {
    if (!isValidObjectId(id)) {
      throw new Error404("This document doesn ot exist.");
    }

    const document = await Document.findByIdAndUpdate(id, body, { new: true });

    if (!document) throw new Error404("This document doesn ot exist.");

    res.status(200).json({ msg: resMsg });
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = updateDocController;

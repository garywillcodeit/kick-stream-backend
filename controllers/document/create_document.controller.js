const Document = require("../../models/document.model");
const responseManager = require("../../utils/features/response_manager");

const createDocController = async (req, res) => {
  const { body, resMsg } = req;
  try {
    const document = await Document.create(body);

    res.status(201).json({ msg: resMsg, documentId: document._id });
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = createDocController;

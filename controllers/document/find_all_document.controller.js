const Document = require("../../models/document.model");
const responseManager = require("../../utils/features/response_manager");

const findAllDocController = async (req, res) => {
  try {
    const documents = await Document.find();

    res.status(200).json(documents);
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = findAllDocController;

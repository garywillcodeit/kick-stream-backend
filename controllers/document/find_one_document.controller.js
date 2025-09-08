const Document = require("../../models/document.model");
const responseManager = require("../../utils/features/response_manager");

const findOneDocController = async (req, res) => {
  const { id } = req.params;
  try {
    const document = await Document.findById(id).lean();

    document.body = document.draft.body;

    res.status(200).json(document);
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = findOneDocController;

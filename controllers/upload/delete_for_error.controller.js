const ContentNotFoundError = require("../../errors/content_not_found.error");
const Content = require("../../models/content.model");
const deleteObjectAWS = require("../../services/aws/delete_object.service");
const getAllAWSKeys = require("../../utils/features/get_all_aws_keys");
const responseManager = require("../../utils/features/response_manager");

const deleteForErrorCtrl = async (req, res) => {
  const { userId } = req;
  const { id } = req.params;
  try {
    const content = await Content.findOne({ _id: id, userId });

    if (!content) {
      throw new ContentNotFoundError();
    }

    const awsKeys = getAllAWSKeys({ content });

    const promises = [Content.deleteOne({ _id: id }), deleteObjectAWS(awsKeys)];

    await Promise.all(promises);

    res.sendStatus(200);
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = deleteForErrorCtrl;

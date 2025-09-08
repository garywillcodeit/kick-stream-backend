const ContentNotFoundError = require("../../errors/content_not_found.error");
const Content = require("../../models/content.model");
const responseManager = require("../../utils/features/response_manager");

const updateContentDataCtrl = async (req, res) => {
  const { userId, body } = req;
  const { slug } = req.params;

  try {
    const content = await Content.findOne({ slug, userId }).select("_id");

    if (!content) {
      throw new ContentNotFoundError();
    }

    await Content.updateOne({ slug, userId }, body);

    res.status(200).json({ msg: "You video has been successfully updated!" });
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = updateContentDataCtrl;

const Content = require("../../models/content.model");

const getPreviousVideoService = async (id) => {
  try {
    return await Content.findOne({
      _id: { $lt: id },
      status: { $ne: "deleted" },
    })
      .sort({
        _id: -1,
      })
      .select("_id");
  } catch (error) {
    throw new Error(error);
  }
};

module.exports = getPreviousVideoService;

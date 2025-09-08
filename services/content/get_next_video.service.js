const Content = require("../../models/content.model");

const getNextVideoService = async (id) => {
  try {
    return await Content.findOne({
      _id: { $gt: id },
      status: { $ne: "deleted" },
    })
      .sort({
        _id: 1,
      })
      .select("_id");
  } catch (error) {
    throw new Error(error);
  }
};

module.exports = getNextVideoService;

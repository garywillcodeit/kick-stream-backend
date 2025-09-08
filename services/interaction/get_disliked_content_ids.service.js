const Dislike = require("../../models/dislike.model");

const getDislikedContentIds = async (userId) => {
  let dislikes = await Dislike.find({ userId }).select("-_id contentId").lean();

  return dislikes.map((e) => e.contentId);
};

module.exports = getDislikedContentIds;

const Content = require("../../models/content.model");

const getRejectedCtnCount = async (userId, nbDays) => {
  const filters = {
    userId,
    status: "permanently-rejected",
  };

  if (nbDays) {
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    filters.rejectedAt = { $gt: sevenDaysAgo };
  }

  return await Content.countDocuments(filters);
};

module.exports = getRejectedCtnCount;

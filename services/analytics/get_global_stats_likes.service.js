const ContentLike = require("../../models/content_like.model");
const analyticsFilters = require("../../utils/data/analytics_filters");
const addMissingAnalytics = require("../../utils/features/add_missing_analytics");

const getGlobalStatsLikes = async (limit = 20) => {
  let content = await ContentLike.aggregate(analyticsFilters(limit));
  return addMissingAnalytics(content, limit);
};

module.exports = getGlobalStatsLikes;

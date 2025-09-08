const Content = require("../../models/content.model");
const analyticsFilters = require("../../utils/data/analytics_filters");
const addMissingAnalytics = require("../../utils/features/add_missing_analytics");

const getGlobalStatsContents = async (limit = 20) => {
  let content = await Content.aggregate(analyticsFilters(limit));
  return addMissingAnalytics(content, limit);
};

module.exports = getGlobalStatsContents;

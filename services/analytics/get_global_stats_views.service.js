const ContentView = require("../../models/content_view.model");
const analyticsFilters = require("../../utils/data/analytics_filters");
const addMissingAnalytics = require("../../utils/features/add_missing_analytics");

const getGlobalStatsViews = async (limit = 20) => {
  let views = await ContentView.aggregate(analyticsFilters(limit));
  return addMissingAnalytics(views, limit);
};

module.exports = getGlobalStatsViews;

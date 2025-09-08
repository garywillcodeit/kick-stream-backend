const User = require("../../models/user.model");
const analyticsFilters = require("../../utils/data/analytics_filters");
const addMissingAnalytics = require("../../utils/features/add_missing_analytics");

const getGlobalStatsUsers = async (limit = 20) => {
  let users = await User.aggregate(analyticsFilters(limit));
  return addMissingAnalytics(users, limit);
};

module.exports = getGlobalStatsUsers;

const Comment = require("../../models/comment.model");
const analyticsFilters = require("../../utils/data/analytics_filters");
const addMissingAnalytics = require("../../utils/features/add_missing_analytics");

const getGlobalStatsComments = async (limit = 20) => {
  let comments = await Comment.aggregate(analyticsFilters(limit));
  return addMissingAnalytics(comments, limit);
};

module.exports = getGlobalStatsComments;

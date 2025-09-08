const CommentLike = require("../../models/comment_like.model");
const analyticsFilters = require("../../utils/data/analytics_filters");
const addMissingAnalytics = require("../../utils/features/add_missing_analytics");

const getGlobalStatsCommentLikes = async (limit = 20) => {
  let commentLikes = await CommentLike.aggregate(analyticsFilters(limit));
  return addMissingAnalytics(commentLikes, limit);
};

module.exports = getGlobalStatsCommentLikes;

const getGlobalStatsComments = require("../../../services/analytics/get_global_stats_comments.service");
const getGlobalStatsViews = require("../../../services/analytics/get_global_stats_views.service");
const getGlobalStatsUsers = require("../../../services/analytics/get_global_stats_users.service");
const responseManager = require("../../../utils/features/response_manager");
const getGlobalStatsContents = require("../../../services/analytics/get_global_stats_contents.service");
const getGlobalStatsLikes = require("../../../services/analytics/get_global_stats_likes.service");
const getGlobalStatsCommentLikes = require("../../../services/analytics/get_global_stats_comment_likes.service");

const getAllAnalytics = async (req, res) => {
  try {
    const [views, comments, users, contents, likes, commentLikes] =
      await Promise.all([
        getGlobalStatsViews(),
        getGlobalStatsComments(),
        getGlobalStatsUsers(),
        getGlobalStatsContents(),
        getGlobalStatsLikes(),
        getGlobalStatsCommentLikes(),
      ]);

    res
      .status(200)
      .json({ views, comments, users, contents, likes, commentLikes });
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = getAllAnalytics;

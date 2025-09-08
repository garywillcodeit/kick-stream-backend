const checkIdenticalComments = require("./check_identical_comments.service");
const getLastHoursCmtCount = require("./get_last_hours_comment_count.service");

const commentLimiterService = async (userId) => {
  const [isCommentLimited, isCommentSpammer] = await Promise.all([
    getLastHoursCmtCount(userId),
    checkIdenticalComments(userId),
  ]);

  return [isCommentLimited, isCommentSpammer];
};

module.exports = commentLimiterService;

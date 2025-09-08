const Comment = require("../../models/comment.model");
const getPastDate = require("../../utils/features/get_past_date");

const getLastHoursCmtCount = async (userId) => {
  const threeHoursAgo = getPastDate("3h"); // 3 hours
  const count = await Comment.countDocuments({
    userId,
    createdAt: { $gte: threeHoursAgo },
  });

  return count >= 30;
};

module.exports = getLastHoursCmtCount;

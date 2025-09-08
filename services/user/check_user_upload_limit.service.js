const UploadLimitError = require("../../errors/upload_limit.error");
const Content = require("../../models/content.model");
const getPastDate = require("../../utils/features/get_past_date");

const checkUserUploadLimit = async (userId, enableThrow = false) => {
  const lastH24 = getPastDate("1D");

  const countlastUploads = await Content.countDocuments({
    userId,
    createdAt: { $gt: lastH24 },
  });

  if (enableThrow && countlastUploads >= 3) {
    throw new UploadLimitError();
  }

  return countlastUploads >= 3;
};

module.exports = checkUserUploadLimit;

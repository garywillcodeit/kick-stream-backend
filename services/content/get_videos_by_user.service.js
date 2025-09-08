const { isValidObjectId } = require("mongoose");
const ObjectIdError = require("../../errors/object_id.error");
const Content = require("../../models/content.model");
const getThumbnailUrls = require("../../utils/features/get_thumbnail_urls");
const getValidObjectIds = require("../../utils/features/get_valid_object_id");

const getVideoByUserSrvc = async (userId, excludedIds = []) => {
  excludedIds = getValidObjectIds(req.body.excludedIds);

  let videos = await Content.find({
    userId,
    _id: { $nin: excludedIds },
    status: { $nin: ["deleted", "permanently-rejected"] },
  })
    .limit(20)
    .lean();

  videos = videos.map((e) => {
    e.thumbnails = getThumbnailUrls(e.thumbnails);
    return e;
  });

  return videos;
};

module.exports = getVideoByUserSrvc;

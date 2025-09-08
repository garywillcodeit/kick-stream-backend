const ContentView = require("../../models/content_view.model");
const getThumbnailUrls = require("../../utils/features/get_thumbnail_urls");
const getDislikedContentIds = require("../interaction/get_disliked_content_ids.service");

const getMostViewedContents = async (userId) => {
  let dislikedContentIds = await getDislikedContentIds(userId);

  let contents = await ContentView.aggregate([
    {
      $group: {
        _id: "$contentId",
        views: { $sum: 1 },
      },
    },
    { $match: { _id: { $nin: dislikedContentIds } } },
    { $sort: { views: -1 } },
    {
      $lookup: {
        from: "contents",
        localField: "_id",
        foreignField: "_id",
        as: "content",
      },
    },
    {
      $unwind: "$content",
    },
    {
      $addFields: {
        title: "$content.title",
        slug: "$content.slug",
        thumbnails: "$content.thumbnails",
        status: "$content.status",
      },
    },
    { $match: { status: "validated" } },
    { $limit: 20 },
    {
      $project: {
        _id: 0,
        views: 1,
        title: 1,
        slug: 1,
        thumbnails: 1,
        status: 1,
      },
    },
  ]);

  return contents.map((e) => {
    e.thumbnails = getThumbnailUrls(e.thumbnails, "small");
    return e;
  });
};

module.exports = getMostViewedContents;

const Content = require("../../models/content.model");
const getThumbnailUrls = require("../../utils/features/get_thumbnail_urls");
const getDislikedContentIds = require("../interaction/get_disliked_content_ids.service");

const getContentsBySearchTerms = async ({ search, excludedIds, userId }) => {
  let titleFilter = [];
  let categoriesFilter = [];

  let dislikedContentIds = await getDislikedContentIds(userId);

  search.split(" ").forEach((item) => {
    const title = {
      title: { $regex: item, $options: "i" },
    };
    titleFilter.push(title);

    const categories = {
      "categories.name": { $regex: item, $options: "i" },
    };
    categoriesFilter.push(categories);
  });

  let contents = await Content.aggregate([
    { $match: { status: "validated" } },
    {
      $lookup: {
        from: "categories",
        localField: "categories",
        foreignField: "_id",
        as: "categories",
      },
    },
    {
      $match: {
        _id: { $nin: [...excludedIds, ...dislikedContentIds] },
        $or: [{ $and: titleFilter }, { $and: categoriesFilter }],
      },
    },
    { $limit: 20 },
    {
      $project: {
        _id: 1,
        title: 1,
        slug: 1,
        thumbnails: 1,
      },
    },
  ]);

  return contents.map((e) => {
    e.thumbnails = getThumbnailUrls(e.thumbnails);
    return e;
  });
};

module.exports = getContentsBySearchTerms;

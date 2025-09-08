const contentViewsLookupAlias = {
  $lookup: {
    from: "contentviews",
    localField: "contents._id",
    foreignField: "contentId",
    as: "contentviews",
  },
};

module.exports = contentViewsLookupAlias;

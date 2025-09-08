const contentLookupAlias = {
  $lookup: {
    from: "contents",
    localField: "_id",
    foreignField: "userId",
    as: "contents",
  },
};

module.exports = contentLookupAlias;

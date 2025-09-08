const commentLookupAlias = (localField) => {
  return {
    $lookup: {
      from: "comments",
      localField,
      foreignField: "contentId",
      as: "comments",
    },
  };
};

module.exports = commentLookupAlias;

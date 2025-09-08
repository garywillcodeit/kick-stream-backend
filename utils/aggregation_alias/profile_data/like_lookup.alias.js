const likeLookupAlias = (localField) => {
  return {
    $lookup: {
      from: "contentlikes",
      localField,
      foreignField: "contentId",
      as: "contentlikes",
    },
  };
};

module.exports = likeLookupAlias;

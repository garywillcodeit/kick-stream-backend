const followLookupAlias = (foreignField, as) => {
  return {
    $lookup: {
      from: "follows",
      localField: "_id",
      foreignField,
      as,
    },
  };
};

module.exports = followLookupAlias;

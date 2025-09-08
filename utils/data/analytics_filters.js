const analyticsFilters = (limit) => {
  return [
    {
      $addFields: {
        dateOnly: {
          $dateToString: {
            format: "%Y-%m-%d",
            date: "$createdAt",
          },
        },
      },
    },
    {
      $group: {
        _id: "$dateOnly",
        count: { $sum: 1 },
      },
    },
    {
      $sort: {
        _id: -1,
      },
    },
    {
      $limit: limit,
    },
    {
      $project: {
        date: "$_id",
        count: 1,
        _id: 0,
      },
    },
  ];
};

module.exports = analyticsFilters;

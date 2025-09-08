const Category = require("../../models/category.model");

const getCategoriesBySearchQuery = async (search) => {
  let filters = [];
  search.split(" ").forEach((item) => {
    filters.push({
      name: { $regex: item, $options: "i" },
    });
  });

  return await Category.find({ $and: filters }).limit(3).select("name slug");
};

module.exports = getCategoriesBySearchQuery;

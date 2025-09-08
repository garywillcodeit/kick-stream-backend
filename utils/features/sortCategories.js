const sortByAlphaOrder = require("./sort_data");

const sortCategories = (categories) => {
  categories = sortByAlphaOrder(categories, "name");
  categories = categories.sort((a, b) => b.selected - a.selected);

  return categories;
};

module.exports = sortCategories;

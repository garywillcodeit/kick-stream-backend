const {
  bigAssWomanCatId,
  allWhiteWomenCatIds,
  pawgCatId,
} = require("./category_ids");

const detectPawg = (categories) => {
  if (categories.length === 2 && categories.includes(bigAssWomanCatId)) {
    for (let cat of allWhiteWomenCatIds) {
      if (categories.includes(cat)) {
        categories.push(pawgCatId);
      }
    }
  }

  return categories;
};

module.exports = detectPawg;

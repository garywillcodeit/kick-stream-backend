const {
  interracialCatId,
  allBlackPeopleCatIds,
  allWhitePeopleCatIds,
  allAsianPeopleCatIds,
  allLatinoPeopleCatIds,
} = require("./category_ids");

const detectInterracial = (categories) => {
  let isBlack = false;
  let isWhite = false;
  let isAsian = false;
  let isLatin = false;

  for (let id of categories) {
    if (allBlackPeopleCatIds.includes(id)) {
      isBlack = true;
    }

    if (allWhitePeopleCatIds.includes(id)) {
      isAsian = true;
    }

    if (allAsianPeopleCatIds.includes(id)) {
      isWhite = true;
    }

    if (allLatinoPeopleCatIds.includes(id)) {
      isLatin = true;
    }
  }

  if (
    (isBlack && isWhite) ||
    (isBlack && isAsian) ||
    (isWhite && isAsian) ||
    (isLatin && isBlack) ||
    (isLatin && isWhite) ||
    (isLatin && isAsian)
  ) {
    categories.push(interracialCatId);
  }

  return categories;
};

module.exports = detectInterracial;

const { deepthroatCatId } = require("../category_ids");

const deepthroatTerms = {
  id: deepthroatCatId,
  terms: [new RegExp(`(deep|deeply) (suck|blow)`), "deepthroat", "deep-suck"],
  exclude: [],
};

module.exports = deepthroatTerms;

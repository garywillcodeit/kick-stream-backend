const { underTheShowerCatId } = require("../category_ids");

const underTheShowerTerms = {
  id: underTheShowerCatId,
  terms: [
    new RegExp(`(in|under)(?: (the|a))? shower`),
    new RegExp(`(takes?|taking) a shower`),
  ],
  exclude: [],
};

module.exports = underTheShowerTerms;

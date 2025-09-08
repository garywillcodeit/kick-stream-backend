const { inTheParkCatId } = require("../category_ids");

const intheParkTerms = {
  id: inTheParkCatId,
  terms: [new RegExp(`in the(?: middle of the)? park`)],
  exclude: [],
};

module.exports = intheParkTerms;

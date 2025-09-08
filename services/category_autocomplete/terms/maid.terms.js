const { maidCatId } = require("../category_ids");
const { allWomanTerms } = require("../terms_definition");

const maidTerms = {
  id: maidCatId,
  terms: [new RegExp(`${allWomanTerms} maid`)],
  exclude: [],
};

module.exports = maidTerms;

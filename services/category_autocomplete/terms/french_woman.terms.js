const { frenchWomanCatId } = require("../category_ids");
const { allWomanTerms } = require("../terms_definition");

const frenchWomanTerms = {
  id: frenchWomanCatId,
  terms: [new RegExp(`french ${allWomanTerms}`), "french couple"],
  exclude: [],
};

module.exports = frenchWomanTerms;

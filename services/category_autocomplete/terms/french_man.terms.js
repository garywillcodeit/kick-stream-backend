const { frenchManCatId } = require("../category_ids");
const { manTerms } = require("../terms_definition");

const frenchManTerms = {
  id: frenchManCatId,
  terms: [new RegExp(`french ${manTerms}`), "french couple"],
  exclude: [],
};

module.exports = frenchManTerms;

const { fitWomanCatId } = require("../category_ids");
const { allWomanTerms } = require("../terms_definition");

const fitWomanTerms = {
  id: fitWomanCatId,
  terms: [new RegExp(`fit ${allWomanTerms}`)],
  exclude: [],
};

module.exports = fitWomanTerms;

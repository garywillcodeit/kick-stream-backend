const { indianWomanCatId } = require("../category_ids");
const { womanTerms } = require("../terms_definition");

const indianWomanTerms = {
  id: indianWomanCatId,
  terms: [new RegExp(`indian ${womanTerms}`)],
  exclude: [],
};

module.exports = indianWomanTerms;

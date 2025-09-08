const { metisWomanCatId } = require("../category_ids");
const { allWomanTerms } = require("../terms_definition");

const metisWomanTerms = {
  id: metisWomanCatId,
  terms: [new RegExp(`(metis|mixed) ${allWomanTerms}`)],
  exclude: [],
};

module.exports = metisWomanTerms;

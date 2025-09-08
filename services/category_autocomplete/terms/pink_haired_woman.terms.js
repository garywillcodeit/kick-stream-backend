const { pinkHairedWomanCatId } = require("../category_ids");
const { getWomanHairTerms } = require("./definer.terms");
const { allWomanTerms, hairTerms } = require("../terms_definition");

const pinkHairedWomanTerms = {
  id: pinkHairedWomanCatId,
  terms: getWomanHairTerms("pink"),
  exclude: [],
};

module.exports = pinkHairedWomanTerms;

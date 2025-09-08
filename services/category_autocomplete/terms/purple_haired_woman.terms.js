const { purpleHairWomanCatId } = require("../category_ids");
const { getWomanHairTerms } = require("./definer.terms");
const { allWomanTerms } = require("../terms_definition");

const purpleHairedWomanTerms = {
  id: purpleHairWomanCatId,
  terms: getWomanHairTerms("purple"),
  exclude: [],
};

module.exports = purpleHairedWomanTerms;

const { blueHairedCatId } = require("../category_ids");
const { getWomanHairTerms } = require("./definer.terms");
const { allWomanTerms, hairTerms } = require("../terms_definition");

const blueHairedWomanTerms = {
  id: blueHairedCatId,
  terms: getWomanHairTerms("blue"),
  exclude: [],
};

module.exports = blueHairedWomanTerms;

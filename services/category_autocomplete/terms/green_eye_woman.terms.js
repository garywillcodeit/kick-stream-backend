const { greenEyedWomanCatId } = require("../category_ids");
const { getWomanEyesTerms } = require("./definer.terms");
const { allWomanTerms } = require("../terms_definition");

const greenEyesWomanTerms = {
  id: greenEyedWomanCatId,
  terms: getWomanEyesTerms("green"),
  exclude: [],
};

module.exports = greenEyesWomanTerms;

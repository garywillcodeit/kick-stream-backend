const { blueEyesWomanCatId } = require("../category_ids");
const { getWomanEyesTerms } = require("./definer.terms");
const { allWomanTerms } = require("../terms_definition");

const blueEyesWomanTerms = {
  id: blueEyesWomanCatId,
  terms: getWomanEyesTerms("blue"),
  exclude: [],
};

module.exports = blueEyesWomanTerms;

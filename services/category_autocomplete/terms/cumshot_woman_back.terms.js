const { cumshotWomanBackCatId } = require("../category_ids");
const { cumshotTerms, allWomanTerms } = require("../terms_definition");
const { getCumshotTerms } = require("./definer.terms");

const cumshotWomanBackTerms = {
  id: cumshotWomanBackCatId,
  terms: [...getCumshotTerms("back")],
  exclude: [],
};

module.exports = cumshotWomanBackTerms;

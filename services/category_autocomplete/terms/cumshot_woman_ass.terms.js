const { cumshotWomanAssCatId } = require("../category_ids");
const { cumshotTerms, allWomanTerms } = require("../terms_definition");
const { getCumshotTerms } = require("./definer.terms");

const cumshotWomanAssTerms = {
  id: cumshotWomanAssCatId,
  terms: [...getCumshotTerms("ass")],
  exclude: [],
};

module.exports = cumshotWomanAssTerms;

const { cumshotWomanBellyCatId } = require("../category_ids");
const { getCumshotTerms } = require("./definer.terms");

const cumshotWomanBellyTerms = {
  id: cumshotWomanBellyCatId,
  terms: [...getCumshotTerms("belly")],
  exclude: [],
};

module.exports = cumshotWomanBellyTerms;

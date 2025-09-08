const { cumshotWomanTitsCatId } = require("../category_ids");
const { allWomanTerms, cumshotTerms } = require("../terms_definition");
const { getCumshotTerms } = require("./definer.terms");

const cumshotWomanTitsTerms = {
  id: cumshotWomanTitsCatId,
  terms: [
    new RegExp("gets her tits? creamed"),
    new RegExp(`${cumshotTerms} on ${allWomanTerms}(?: s)? tits`),
    ...getCumshotTerms("tits"),
  ],
  exclude: [],
};

module.exports = cumshotWomanTitsTerms;

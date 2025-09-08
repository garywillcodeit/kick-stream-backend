const { cumshotWomanMouthCatId } = require("../category_ids");
const { cumshotTerms, allWomanTerms } = require("../terms_definition");

const cumshotWomanMouthTerms = {
  id: cumshotWomanMouthCatId,
  terms: [new RegExp(`${cumshotTerms} (on|in) ${allWomanTerms}(?: s)? mouth`)],
  exclude: [],
};

module.exports = cumshotWomanMouthTerms;

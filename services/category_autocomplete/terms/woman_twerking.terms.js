const { womanTwerkingCatId } = require("../category_ids");
const { allWomanTerms } = require("../terms_definition");

const womanTwerkingTerms = {
  id: womanTwerkingCatId,
  terms: [new RegExp(`${allWomanTerms} (twerks?|(is|are) twerking|twerked)`)],
  exclude: [],
};

module.exports = womanTwerkingTerms;

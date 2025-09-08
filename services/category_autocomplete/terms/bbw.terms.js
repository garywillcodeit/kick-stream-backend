const { bbwCatId } = require("../category_ids");
const { allWomanTerms, bigSizeTerms } = require("../terms_definition");

const bbwTerms = {
  id: bbwCatId,
  terms: ["bbw", new RegExp(`${bigSizeTerms} beautiful ${allWomanTerms}`)],
  exclude: [],
};

module.exports = bbwTerms;

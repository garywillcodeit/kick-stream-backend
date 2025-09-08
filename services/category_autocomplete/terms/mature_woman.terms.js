const { matureWomanCatId } = require("../category_ids");
const { allWomanTerms } = require("../terms_definition");

const matureWomanTerms = {
  id: matureWomanCatId,
  terms: [new RegExp(`mature ${allWomanTerms}`)],
  exclude: [],
};

module.exports = matureWomanTerms;

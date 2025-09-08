const { muscularManCatId } = require("../category_ids");
const { allWomanTerms } = require("../terms_definition");

const muscularManTerms = {
  id: muscularManCatId,
  terms: [new RegExp(`muscular ${allWomanTerms}`)],
  exclude: [],
};

module.exports = muscularManTerms;

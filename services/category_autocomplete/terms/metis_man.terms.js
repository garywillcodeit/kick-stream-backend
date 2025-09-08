const { metisManCatId } = require("../category_ids");
const { manTerms } = require("../terms_definition");

const metisManTerms = {
  id: metisManCatId,
  terms: [new RegExp(`(metis|mixed) ${manTerms}`)],
  exclude: [],
};

module.exports = metisManTerms;

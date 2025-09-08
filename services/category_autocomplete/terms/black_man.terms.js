const { blackManCatId } = require("../category_ids");
const { manTerms } = require("../terms_definition");

const blackManTerms = {
  id: blackManCatId,
  terms: [new RegExp(`black ${manTerms}`), "black couple"],
  exclude: [],
};

module.exports = blackManTerms;

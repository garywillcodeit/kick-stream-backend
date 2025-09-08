const { brownManCatId } = require("../category_ids");
const { manTerms } = require("../terms_definition");

const brownManTerms = {
  id: brownManCatId,
  terms: [new RegExp(`brown ${manTerms}`)],
  exclude: [],
};

module.exports = brownManTerms;

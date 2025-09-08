const { whiteManCatId } = require("../category_ids");
const { manTerms } = require("../terms_definition");

const whiteManTerms = {
  id: whiteManCatId,
  terms: [new RegExp(`white ${manTerms}`), "white couple"],
  exclude: [],
};

module.exports = whiteManTerms;

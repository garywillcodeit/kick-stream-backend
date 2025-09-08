const { asianWomanCatId } = require("../category_ids");
const { manTerms } = require("../terms_definition");

const asianManTerms = {
  id: asianWomanCatId,
  terms: [new RegExp(`asian ${manTerms}`), "asian couple"],
  exclude: [],
};
module.exports = asianManTerms;

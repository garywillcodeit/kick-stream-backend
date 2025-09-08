const { asianWomanCatId } = require("../category_ids");
const { womanTerms } = require("../terms_definition");

const asianWomanTerms = {
  id: asianWomanCatId,
  terms: [new RegExp(`asian ${womanTerms}`), "asian couple"],
  exclude: [],
};
module.exports = asianWomanTerms;

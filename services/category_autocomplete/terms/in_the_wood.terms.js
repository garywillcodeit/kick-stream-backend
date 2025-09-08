const { inTheWoodCatId } = require("../category_ids");

const inTheWoodTerms = {
  id: inTheWoodCatId,
  terms: [new RegExp(`in(?: \\w+){0,3} forest`), "in the wood"],
  exclude: [],
};

module.exports = inTheWoodTerms;

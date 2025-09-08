const { bigTitsCatId } = require("../category_ids");
const bigSizeTerms = require("../labels/big_size.label");

const bigTitsTerms = {
  id: bigTitsCatId,
  terms: [new RegExp(`${bigSizeTerms} tits`)],
  exclude: [],
};

module.exports = bigTitsTerms;

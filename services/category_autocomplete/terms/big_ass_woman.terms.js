const { bigAssWomanCatId } = require("../category_ids");
const bigSizeTerms = require("../labels/big_size.label");
const { allWomanTerms } = require("../terms_definition");

const bigAssWomanTerms = {
  id: bigAssWomanCatId,
  terms: [
    new RegExp(`${bigSizeTerms} ass ${allWomanTerms}`),
    new RegExp(`her ${bigSizeTerms} ass`),
    new RegExp(`${allWomanTerms} with(?: a)? ${bigSizeTerms} ass`),
  ],
  exclude: [],
};

module.exports = bigAssWomanTerms;

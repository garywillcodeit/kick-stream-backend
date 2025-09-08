const { curlyWomanCatId } = require("../category_ids");
const { allWomanTerms } = require("../terms_definition");

const curlyWomanTerms = {
  id: curlyWomanCatId,
  terms: [
    new RegExp(`(curly|curly( hair|-hair| haired|-haired)) ${allWomanTerms}`),
  ],
  exclude: [],
};

module.exports = curlyWomanTerms;

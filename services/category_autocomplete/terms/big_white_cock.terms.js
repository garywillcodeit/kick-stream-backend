const { bigWhiteCockCatId } = require("../category_ids");
const maleSexTerms = require("../labels/male_sex.label");
const bigSizeTerms = require("../labels/big_size.label");

const bigWhiteCockTerms = {
  id: bigWhiteCockCatId,
  terms: [new RegExp(`${bigSizeTerms} white ${maleSexTerms}`)],
  exclude: [],
};

module.exports = bigWhiteCockTerms;

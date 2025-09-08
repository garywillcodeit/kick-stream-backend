const { bbcCatId } = require("../category_ids");
const maleSexTerms = require("../labels/male_sex.label");
const { bigSizeTerms } = require("../terms_definition");

const bbcTerms = {
  id: bbcCatId,
  terms: ["bbc", new RegExp(`${bigSizeTerms} black ${maleSexTerms}`)],
  exclude: [],
};

module.exports = bbcTerms;

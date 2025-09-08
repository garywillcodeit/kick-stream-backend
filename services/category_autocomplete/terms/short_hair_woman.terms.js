const { shortHairWomanCatId } = require("../category_ids");
const { allWomanTerms } = require("../terms_definition");

const shorthairWomanTerms = {
  id: shortHairWomanCatId,
  terms: [
    new RegExp(`short( hair| haired|-hair|-haired)${allWomanTerms}`),
    new RegExp(`${allWomanTerms} with short hair`),
  ],
  exclude: [],
};

module.exports = shorthairWomanTerms;

const { tattooedWomanCatId } = require("../category_ids");
const { allWomanTerms } = require("../terms_definition");

const tattooedWomanTerms = {
  id: tattooedWomanCatId,
  terms: [
    new RegExp(`tattooed ${allWomanTerms}`),
    new RegExp(`${allWomanTerms} with multiple tattoos`),
  ],
  exclude: [],
};

module.exports = tattooedWomanTerms;

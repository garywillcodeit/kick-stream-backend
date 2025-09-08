const { whiteWomanCatId } = require("../category_ids");
const { womanTerms, appearanceTerms } = require("../terms_definition");

const whiteWomanTerms = {
  id: whiteWomanCatId,
  terms: [
    new RegExp(`white(?: ${appearanceTerms})? ${womanTerms}`),
    "white couple",
  ],
  exclude: [],
};

module.exports = whiteWomanTerms;

const { tannedSkinWomanCatId } = require("../category_ids");
const { allWomanTerms } = require("../terms_definition");

const tannedSkinWomanTerms = {
  id: tannedSkinWomanCatId,
  terms: [new RegExp(`tanned(?: skin)? ${allWomanTerms}`)],
  exclude: [],
};

module.exports = tannedSkinWomanTerms;

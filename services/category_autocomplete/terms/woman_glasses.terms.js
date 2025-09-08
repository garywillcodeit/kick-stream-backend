const { womanWithGlassesCatId } = require("../category_ids");
const { allWomanTerms } = require("../terms_definition");

const womanGlassesTerms = {
  id: womanWithGlassesCatId,
  terms: [
    "her glasses",
    new RegExp(`${allWomanTerms} (wearing glasses|with glasses on)`),
  ],
  exclude: [],
};

module.exports = womanGlassesTerms;

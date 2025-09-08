const { womanDreadlocksCatId } = require("../category_ids");
const { allWomanTerms } = require("../terms_definition");

const womanDreadlocksTerms = {
  id: womanDreadlocksCatId,
  terms: [
    new RegExp(`${allWomanTerms} with dreadlocks`),
    new RegExp(`dreadlocked ${allWomanTerms}`),
  ],
  exclude: [],
};

module.exports = womanDreadlocksTerms;

const { womanSquirtingCatId } = require("../category_ids");
const { randomWords4 } = require("../labels/random_words.label");
const { allWomanTerms } = require("../terms_definition");

const womanSquirtingTerms = {
  id: womanSquirtingCatId,
  terms: [
    new RegExp(
      `${allWomanTerms}${randomWords4} (squirts?|(is|are) squirting)|squirted`
    ),
  ],
  exclude: [],
};

module.exports = womanSquirtingTerms;

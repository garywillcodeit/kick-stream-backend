const { youngWomanCatId } = require("../category_ids");
const { randomWords } = require("../labels/random_words.label");
const { allWomanTerms } = require("../terms_definition");

const youngWomanTerms = {
  id: youngWomanCatId,
  terms: [new RegExp(`young${randomWords(3)} ${allWomanTerms}`)],
  exclude: [],
};

module.exports = youngWomanTerms;

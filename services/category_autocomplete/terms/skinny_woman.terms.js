const { skinnyWomanCatId } = require("../category_ids");
const { randomWords } = require("../labels/random_words.label");
const { allWomanTerms } = require("../terms_definition");

const skinnyWomanTerms = {
  id: skinnyWomanCatId,
  terms: [new RegExp(`skinny${randomWords(3)} ${allWomanTerms}`)],
  exclude: [],
};

module.exports = skinnyWomanTerms;

const { skinnyManCatId } = require("../category_ids");
const { randomWords } = require("../labels/random_words.label");
const { allManTerms } = require("../terms_definition");

const skinnyManTerms = {
  id: skinnyManCatId,
  terms: [new RegExp(`skinny${randomWords(3)} ${allManTerms}`)],
  exclude: [],
};

module.exports = skinnyManTerms;

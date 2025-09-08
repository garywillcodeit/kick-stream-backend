const { blowjobCatId } = require("../category_ids");
const maleSexTerms = require("../labels/male_sex.label");
const { randomWords } = require("../labels/random_words.label");

const blowjobTerms = {
  id: blowjobCatId,
  terms: [
    // "suck",
    "blowjob",
    new RegExp(`(gives?|giving) head`),
    "mouth fuck",
    new RegExp(`${maleSexTerms} in${randomWords(3)} mouths?`),
  ],
  exclude: [],
};

module.exports = blowjobTerms;

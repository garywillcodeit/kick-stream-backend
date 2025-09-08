const { creamyPussyCatId } = require("../category_ids");
const maleSexTerms = require("../labels/male_sex.label");
const { randomWords } = require("../labels/random_words.label");
const { allWomanTerms } = require("../terms_definition");

const creamyPussyTerms = {
  id: creamyPussyCatId,
  terms: [
    "pussy creams",
    `creamy(?: \\w+){0,3} pussy`,
    new RegExp(`${allWomanTerms}.*gets(?: \\w+){0,3} creamy`),
    new RegExp(
      `creams? (all over|all over on|on)${randomWords(3)} ${maleSexTerms}`
    ),
    new RegExp(
      `(fucks?|fucked by) a ${maleSexTerms} and (creams?|creamed) (all over|all over on|on) it`
    ),
  ],
  exclude: [],
};

module.exports = creamyPussyTerms;

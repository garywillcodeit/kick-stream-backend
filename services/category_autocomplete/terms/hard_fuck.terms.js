const { hardFuckCatId } = require("../category_ids");
const { allManTerms } = require("../terms_definition");

const hardFuckTerms = {
  id: hardFuckCatId,
  terms: [
    "hard fuck",
    "hardly fucked",
    "hardly fuck",
    "hardly doggy fucked",
    "hardly ride",
    new RegExp(`(hard|hardly) fucks?`),
    new RegExp(`(hard|hardly) rides? (a|her) ${allManTerms}`),
  ],
  exclude: [],
};

module.exports = hardFuckTerms;

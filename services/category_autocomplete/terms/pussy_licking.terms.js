const getActions = require("../actions/get.action");
const lickActions = require("../actions/lick.action");
const { pussyLickingCatId } = require("../category_ids");
const { randomWords3 } = require("../labels/random_words.label");
const { allWomanTerms } = require("../terms_definition");

const pussyLickingTerms = {
  id: pussyLickingCatId,
  terms: [
    new RegExp(`${allWomanTerms} ${getActions} her pussy licked`),
    new RegExp(
      `${lickActions}${randomWords3} (a|her|his)(?: ${allWomanTerms})?(?: s)? pussy`
    ),
  ],
  exclude: [],
};

module.exports = pussyLickingTerms;

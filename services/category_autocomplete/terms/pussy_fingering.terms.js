const fingerAction = require("../actions/finger.action");
const getActions = require("../actions/get.action");
const { pussyFingeringCatId } = require("../category_ids");
const { randomWords3 } = require("../labels/random_words.label");
const { allWomanTerms } = require("../terms_definition");

const pussyFingeringTerms = {
  id: pussyFingeringCatId,
  terms: [
    new RegExp(`${allWomanTerms} ${getActions} her pussy fingered`),
    new RegExp(
      `${fingerAction} (a|her|his|their)${randomWords3} (pussy|pussies)`
    ),
  ],
  exclude: [],
};

module.exports = pussyFingeringTerms;

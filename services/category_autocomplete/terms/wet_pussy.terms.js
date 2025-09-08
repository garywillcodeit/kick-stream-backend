const { wetPussyCatId } = require("../category_ids");
const { allWomanTerms } = require("../terms_definition");

const wetPussyTerms = {
  id: wetPussyCatId,
  terms: [
    "wet pussy",
    new RegExp(`${allWomanTerms} wetly`),
    new RegExp(
      `${allWomanTerms}.*(get|gets) (wet|very wet|her pussy (wet|very wet))`
    ),
    new RegExp(`(pussy|pussies) (is|are) wet`),
    new RegExp(`how wet (her|their) (pussy|pussies) (is|are)`),
  ],
  exclude: [],
};

module.exports = wetPussyTerms;

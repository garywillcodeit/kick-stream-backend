const masturbateActions = require("../actions/masturbate.action");
const touchActions = require("../actions/touch.action");
const { womanMasturbationCatId } = require("../category_ids");
const { allWomanTerms } = require("../terms_definition");

const womanMasturbationTerms = {
  id: womanMasturbationCatId,
  terms: [new RegExp(`(${masturbateActions}|${touchActions})`)],
  exclude: [],
};

module.exports = womanMasturbationTerms;

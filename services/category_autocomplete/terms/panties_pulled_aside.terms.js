const pullActions = require("../actions/pull.action");
const { pantiesPulledAsideCatId } = require("../category_ids");

const pantiesPulledAsideTerms = {
  id: pantiesPulledAsideCatId,
  terms: [
    "pulls her thong aside",
    new RegExp(`${pullActions} her (panties?|thong) aside`),
    new RegExp(`${pullActions} aside her (panties?|thong)`),
    new RegExp("her (thong|panties) pulled aside"),
  ],
  exclude: [],
};

module.exports = pantiesPulledAsideTerms;

const { atTheBeachCatId } = require("../category_ids");

const atTheBeachTerms = {
  id: atTheBeachCatId,
  terms: [
    new RegExp("(on|at) the (beach|sand)"),
    new RegExp("on a (boat|jetski|jet-ski|jet ski)"),
  ],
  exclude: [],
};

module.exports = atTheBeachTerms;

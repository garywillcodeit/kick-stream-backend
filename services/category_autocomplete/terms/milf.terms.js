const { milfCatId } = require("../category_ids");

const milfTerms = {
  id: milfCatId,
  terms: ["milf", "mylf", new RegExp("mother (i|you)('d| would) like to fuck")],
  exclude: [],
};

module.exports = milfTerms;

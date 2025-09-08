const { fatPussyCatId } = require("../category_ids");
const bigSizeTerms = require("../labels/big_size.label");

const fatPussyTerms = {
  id: fatPussyCatId,
  terms: [new RegExp(`${bigSizeTerms} pussy`)],
  exclude: [],
};

module.exports = fatPussyTerms;

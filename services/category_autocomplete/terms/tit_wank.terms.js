const { titWankCatId } = require("../category_ids");

const titWankTerms = {
  id: titWankCatId,
  terms: [new RegExp(`(tits?)(-wank?| wank?)`)],
  exclude: [],
};

module.exports = titWankTerms;

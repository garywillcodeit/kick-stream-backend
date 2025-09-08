const { cowgirlCatId } = require("../category_ids");

const cowgirlTerms = {
  id: cowgirlCatId,
  terms: ["cow girl", "cowgirl"],
  exclude: [new RegExp(`reverse (cowgirl|cow girl|cow-girl)`)],
};

module.exports = cowgirlTerms;

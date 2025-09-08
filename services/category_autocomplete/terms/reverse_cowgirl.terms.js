const { reverseCowgirlCatId } = require("../category_ids");

const reverseCowgirlTerms = {
  id: reverseCowgirlCatId,
  terms: [new RegExp(`reverse (cowgirl|cow girl|cow-girl)`)],
  exclude: [],
};

module.exports = reverseCowgirlTerms;

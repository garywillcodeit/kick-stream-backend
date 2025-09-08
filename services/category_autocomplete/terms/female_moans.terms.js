const { femaleMoansCatId } = require("../category_ids");
const { randomWords } = require("../labels/random_words.label");
const { allWomanTerms } = require("../terms_definition");

const femaleMoansTerms = {
  id: femaleMoansCatId,
  terms: [
    new RegExp(`${allWomanTerms} ((is|are) moaning|moaning|moans?|moaned)`),
    new RegExp(
      `${allWomanTerms}${randomWords(
        4
      )} and ((is|are) moaning|moaning|moans?|moaned)`
    ),
    new RegExp(`${allWomanTerms} (gets?|got|has|have) an orgasm`),
  ],
  exclude: [],
};

module.exports = femaleMoansTerms;

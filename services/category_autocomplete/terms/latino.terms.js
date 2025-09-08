const { latinoManCatId } = require("../category_ids");
const { manTerms } = require("../terms_definition");

const latinoTerms = {
  id: latinoManCatId,
  terms: [
    "latino couple",
    new RegExp(`latino ${manTerms}`),
    new RegExp(
      `(fucks?|fucking|rides?|riding|(gets?|getting) fucked by|sucks?|gives? head to) (a|her|their|your) latino`
    ),
  ],
  exclude: [],
};

module.exports = latinoTerms;

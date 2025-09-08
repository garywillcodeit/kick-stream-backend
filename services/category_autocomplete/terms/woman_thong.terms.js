const takeOffActions = require("../actions/take_off.action");
const wearActions = require("../actions/wear.action");
const { womanWithThongCatId } = require("../category_ids");
const { randomWords3 } = require("../labels/random_words.label");
const { allWomanTerms } = require("../terms_definition");

const womanThongTerms = {
  id: womanWithThongCatId,
  terms: [
    "her thong",
    new RegExp(
      `${allWomanTerms} (${wearActions}|with|${takeOffActions})${randomWords3} thong`
    ),
  ],
  exclude: [],
};

module.exports = womanThongTerms;

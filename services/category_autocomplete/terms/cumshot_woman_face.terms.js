const getActions = require("../actions/get.action");
const { facialCatId } = require("../category_ids");
const { cumshotTerms, allWomanTerms } = require("../terms_definition");
const { getCumshotTerms } = require("./definer.terms");

const cumshotWomanFace = {
  id: facialCatId,
  terms: [
    ...getCumshotTerms("face"),
    new RegExp(`${allWomanTerms} ${getActions} (a face cumshot|facialized)`),
    "cumshot on her face",
    // new RegExp(
    //   `${allWomanTerms}.*(gets?|getting|(is|are) getting|got) (facialized|(a cumshot|cumshoted) on her face)`
    // ),
  ],
  exclude: [],
};

module.exports = cumshotWomanFace;

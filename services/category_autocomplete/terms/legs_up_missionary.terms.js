const { legsUpMissionaryCatId } = require("../category_ids");

const legsUpMissionaryTerms = {
  id: legsUpMissionaryCatId,
  terms: [new RegExp("legs?(-up| up) missionary")],
  exclude: [],
};

module.exports = legsUpMissionaryTerms;

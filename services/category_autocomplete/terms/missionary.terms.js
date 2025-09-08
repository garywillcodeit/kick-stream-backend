const { missionaryCatId } = require("../category_ids");

const missionaryTerms = {
  id: missionaryCatId,
  terms: ["missionary"],
  exclude: [new RegExp("legs?(-up| up) missionary")],
};

module.exports = missionaryTerms;

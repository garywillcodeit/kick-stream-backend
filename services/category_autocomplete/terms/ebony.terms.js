const { ebonyCatId } = require("../category_ids");
const appearanceLabels = require("../labels/appearance.label");
const { womanTerms } = require("../terms_definition");

const ebonyTerms = {
  id: ebonyCatId,
  terms: [
    "ebony",
    "black couple",
    new RegExp(`black(?: ${appearanceLabels})? ${womanTerms}`),
  ],
  exclude: [],
};

module.exports = ebonyTerms;

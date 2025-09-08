const { publicCatId } = require("../category_ids");
const placesLabels = require("../labels/places.label");

const publicTerms = {
  id: publicCatId,
  terms: ["public", "outside"],
  exclude: [],
};

module.exports = publicTerms;

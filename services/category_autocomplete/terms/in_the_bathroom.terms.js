const { inTheBathroomCatId } = require("../category_ids");
const placesLabels = require("../labels/places.label");

const inTheBathroomTerms = {
  id: inTheBathroomCatId,
  terms: [
    new RegExp(`in the(?: ${placesLabels}(?: s)?)? bathroom`),
    new RegExp(`in the (bath|bathroom|bathtub)`),
    new RegExp("on the bathroom(?: s)? (floor|ground)"),
    new RegExp("in the toilets?"),
  ],
  exclude: [],
};

module.exports = inTheBathroomTerms;

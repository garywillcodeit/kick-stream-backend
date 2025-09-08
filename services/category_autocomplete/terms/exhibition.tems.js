const { exhibitionCatId } = require("../category_ids");
const maleSexTerms = require("../labels/male_sex.label");
const placesLabels = require("../labels/places.label");

const exhibitionTerms = {
  id: exhibitionCatId,
  terms: [
    "exhibit",
    "outside",
    new RegExp(
      `(flash|flashes|(is|are) flashing|flashed) (her pussy|his ${maleSexTerms})`
    ),
    new RegExp(`in the(?: middle of the)? ${placesLabels}`),
  ],
  exclude: [],
};

module.exports = exhibitionTerms;

const { inTheCarCatId } = require("../category_ids");

const inTheCarTerms = {
  id: inTheCarCatId,
  terms: [
    new RegExp(`(in|on)(?: \\w+){0,3} (car|bus)`),
    new RegExp(`while (he|she) (drives|is driving)`),
    "on the back seat of the car",
  ],
  exclude: [],
};

module.exports = inTheCarTerms;

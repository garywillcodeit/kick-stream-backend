const { analFuckCatId } = require("../category_ids");
const { allWomanTerms } = require("../terms_definition");

const analFuckTerms = {
  id: analFuckCatId,
  terms: [
    new RegExp(`gets?(?: hardly)? ass fucked`),
    "fucked in both hole",
    "sodomize",
    "anal fuck",
    "being ass fucked",
    new RegExp(`${allWomanTerms} gets? pussy and ass fucked`),
    new RegExp("(take|takes) a (cock|dick|BBC) in her (ass|asshole)"),
  ],
  exclude: [new RegExp("(big) ass fucks?")],
};

module.exports = analFuckTerms;

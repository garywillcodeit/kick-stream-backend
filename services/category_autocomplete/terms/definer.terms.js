const cumshotTerms = require("../actions/cumshot.action");
const bigSizeTerms = require("../labels/big_size.label");
const { randomWords3 } = require("../labels/random_words.label");
const { hairTerms, allWomanTerms, eyesTerms } = require("../terms_definition");

const getWomanHairTerms = (color) => {
  return [
    new RegExp(`${color}${hairTerms} ${allWomanTerms}`),
    new RegExp(`${allWomanTerms} with${randomWords3} ${color}${hairTerms}`),
    new RegExp(`her ${color}${hairTerms}`),
  ];
};

const getWomanEyesTerms = (color) => {
  return [
    new RegExp(`${color}${eyesTerms} ${allWomanTerms}`),
    new RegExp(`${allWomanTerms} with ${color}${eyesTerms}`),
    new RegExp(`her ${color}${eyesTerms}`),
  ];
};

const getCumshotTerms = (type) => {
  return [
    new RegExp(
      `${cumshotTerms} on ${allWomanTerms}(?: s)?(?: ${bigSizeTerms})? ${type}`
    ),
    new RegExp(`${cumshotTerms} on(?: her)? ${type}`),
  ];
};

module.exports = { getWomanHairTerms, getWomanEyesTerms, getCumshotTerms };

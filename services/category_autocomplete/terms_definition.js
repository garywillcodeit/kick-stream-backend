const appearanceLabels = require("./labels/appearance.label");
const eyesLabels = require("./labels/eyes.label");
const hairLabels = require("./labels/hair.label");
const { manLabels } = require("./labels/man.labels");
const raceLabels = require("./labels/races.label");
const { womanLabels, whiteWomanLabels } = require("./labels/woman.label");

const womanTerms = `(${womanLabels()})`;
const womanWithRaceTerms = `${raceLabels}(?: \\+w){0,1} (${womanLabels()})`;
const allWomanTerms = `(${womanTerms}|${womanWithRaceTerms})`;

const whiteWomanTerms = `(${whiteWomanLabels()}) (${womanLabels()})`;
const whiteWomanOneWordTerms = `(${whiteWomanLabels()})`;
const allWhiteWomanTerms = `(${whiteWomanTerms}|${whiteWomanOneWordTerms})`;

const manTerms = `(${manLabels()})`;
const manWithRaceTerms = `${raceLabels} (${manLabels()})`;
const allManTerms = `(${manTerms}|${manWithRaceTerms})`;

const hairTerms = `(${hairLabels()})`;
const eyesTerms = `(${eyesLabels()})`;
const appearanceTerms = `(${appearanceLabels})`;

module.exports = {
  womanTerms,
  womanWithRaceTerms,
  whiteWomanTerms,
  whiteWomanOneWordTerms,
  allWhiteWomanTerms,
  allWomanTerms,
  manTerms,
  manWithRaceTerms,
  allManTerms,
  hairTerms,
  eyesTerms,
  appearanceTerms,
};

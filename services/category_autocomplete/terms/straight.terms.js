const fingerAction = require("../actions/finger.action");
const fuckAction = require("../actions/fuck.action");
const giveActions = require("../actions/give.action");
const rideAction = require("../actions/ride.action");
const suckAction = require("../actions/suck.action");
const { straightCatId } = require("../category_ids");
const maleSexTerms = require("../labels/male_sex.label");
const raceLabels = require("../labels/races.label");
const { randomWords, randomWords3 } = require("../labels/random_words.label");
const { randomWords4 } = require("../labels/random_words.label");
const { allManTerms, allWomanTerms } = require("../terms_definition");

const straightTerms = {
  id: straightCatId,
  terms: [
    new RegExp(
      `(fucked|creampied) by (a|her) (${allManTerms}|${maleSexTerms})`
    ),
    new RegExp(
      `${allWomanTerms}${randomWords4} (${fuckAction}|${rideAction}|${suckAction})${randomWords4}(?: by)?(?: (a|her))? (${allManTerms}|${maleSexTerms})`
    ),

    new RegExp(
      `(${allManTerms}|${maleSexTerms})${randomWords4} (${fuckAction}|${fingerAction}) (a|his) ${allWomanTerms}`
    ),
    // new RegExp(`her ${allManTerms}`),
    // new RegExp(`his ${allWomanTerms}`),
    new RegExp(`${giveActions}${randomWords3} blowjob to her boyfriend`),
    new RegExp(`her (${allManTerms}|${maleSexTerms})(?: s)? ${maleSexTerms}`),
    new RegExp(`his ${allWomanTerms}`),
    new RegExp(`${raceLabels} couple`),
    new RegExp(`her ${allManTerms}`),
  ],
  exclude: [],
};

module.exports = straightTerms;

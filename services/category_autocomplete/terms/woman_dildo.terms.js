const exciteActions = require("../actions/excite.action");
const masturbateActions = require("../actions/masturbate.action");
const { womanDildoCatId } = require("../category_ids");
const { randomWords4 } = require("../labels/random_words.label");
const { allWomanTerms } = require("../terms_definition");

const womanDildoTerms = {
  id: womanDildoCatId,
  terms: [
    new RegExp("(rides?|riding|uses?|using) her (dildo|vibrator)"),
    new RegExp(
      `${allWomanTerms}${randomWords4} (rides?|riding|uses?|using)(?: (a|her))? (dildo|vibrator)`
    ),
    new RegExp(
      `${allWomanTerms}${randomWords4} (${masturbateActions}|${exciteActions})(?: herself)? with(?: (a|her))? dildo`
    ),
    new RegExp(`takes? a(?: big)? dildo in (her|their) (ass|pussy)`),
    new RegExp(`her (asshole|pussy) with dildos?`),
    "jumps on her dildo",
  ],
  exclude: [],
};

module.exports = womanDildoTerms;

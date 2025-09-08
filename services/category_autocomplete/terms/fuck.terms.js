const jumpActions = require("../actions/jump.actions");
const { fuckCatId } = require("../category_ids");
const maleSexTerms = require("../labels/male_sex.label");
const { allWomanTerms } = require("../terms_definition");

const fuckTerms = {
  id: fuckCatId,
  terms: [
    "fuck",
    "ride",
    "riding",
    "couple has sex",
    new RegExp(`rides? (a|her) (boyfriend|dick|cock|bbc)`),
    new RegExp(`(gets|takes) a (bbc|cock|dick) in her pussy`),
    new RegExp(`${jumpActions} on a ${maleSexTerms}`),
    new RegExp(`${allWomanTerms} gets? pussy and ass fucked`),
  ],
  exclude: [
    new RegExp(`mouth (fuck|fucked)`),
    new RegExp(`(hard|hardly) (fucks?|fucked)`),
    new RegExp(`ass (fuck|fucked)`),
    new RegExp(`(ride|rides|riding) (a|her|my) dildo`),
  ],
};

module.exports = fuckTerms;

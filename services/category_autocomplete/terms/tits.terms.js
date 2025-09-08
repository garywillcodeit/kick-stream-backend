const exposeActions = require("../actions/expose.action");
const flashActions = require("../actions/flash.action");
const showActions = require("../actions/show.action");
const { titsCatId } = require("../category_ids");

const titsTerms = {
  id: titsCatId,
  terms: [
    new RegExp(
      `(${showActions}|${flashActions}|${exposeActions}) (her|their) tits?`
    ),
    new RegExp(
      `(${showActions}|${flashActions}|${exposeActions}) (her|their) big (ass|asses) and tits?`
    ),
  ],
  exclude: [],
};

module.exports = titsTerms;

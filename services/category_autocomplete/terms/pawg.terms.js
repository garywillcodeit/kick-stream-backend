const exposeActions = require("../actions/expose.action");
const flashActions = require("../actions/flash.action");
const showActions = require("../actions/show.action");
const { pawgCatId } = require("../category_ids");
const bigSizeTerms = require("../labels/big_size.label");
const { allWhiteWomanTerms } = require("../terms_definition");

const pawgTerms = {
  id: pawgCatId,
  terms: [
    "pawg",
    new RegExp(`${bigSizeTerms} ass ${allWhiteWomanTerms}`),
    new RegExp(`${allWhiteWomanTerms} with(?: a)? ${bigSizeTerms} ass`),
    new RegExp(
      `${allWhiteWomanTerms} (gets?|got) (her|their) ${bigSizeTerms} ass`
    ),
    new RegExp(
      `${allWhiteWomanTerms} (${showActions}|${exposeActions}|${flashActions}) (her|their) ${bigSizeTerms} ass`
    ),
  ],
  exclude: [],
};

module.exports = pawgTerms;

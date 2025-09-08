const { removeCondomCatId } = require("../category_ids");

const removeCondomTerms = {
  id: removeCondomCatId,
  terms: [
    new RegExp(
      `(removes?|removed|(pulls?|pulled) off|(takes?|took) off) (condom|the condom)`
    ),
    new RegExp(`(takes?|took|pulls?|pulled) (condom|the condom) (off|out)`),
  ],
  exclude: [],
};

module.exports = removeCondomTerms;

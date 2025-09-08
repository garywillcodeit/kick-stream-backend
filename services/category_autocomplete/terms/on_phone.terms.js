const { onPhoneCatId } = require("../category_ids");

const onPhoneTerms = {
  id: onPhoneCatId,
  terms: [
    new RegExp(`(talk|talks|talking|talked) (on|on the) phone`),
    "meeting call",
  ],
  exclude: [],
};

module.exports = onPhoneTerms;

const xssFilters = require("xss-filters");
const he = require("he");
const MaliciousContentError = require("../../errors/malicious_content.error");

const xssProtection = (value) => {
  const decodedData = he.decode(value);

  const sanitizedData = xssFilters.inHTMLData(decodedData);

  if (decodedData !== sanitizedData) {
    throw new MaliciousContentError();
  }
};

module.exports = xssProtection;

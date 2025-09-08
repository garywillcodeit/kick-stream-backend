const EmailDomain = require("../../models/email_domain.model");
const responseManager = require("../../utils/features/response_manager");

const findAllEmailDomainCtrl = async (req, res) => {
  try {
    let domains = await EmailDomain.find().select("-_id domain").lean();

    domains = domains.reduce((acc, dom) => {
      const existing = acc.find((e) => e.domain === dom.domain);

      if (existing) {
        existing.count++;
      } else {
        acc.push({ domain: dom.domain, count: 1 });
      }
      return acc;
    }, []);

    res.status(200).json(domains);
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = findAllEmailDomainCtrl;

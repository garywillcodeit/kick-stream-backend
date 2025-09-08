const { default: axios } = require("axios");
const Visit = require("../models/visit.model");

const createVisit = async (req, res, next) => {
  let { userId, unloggedUserId, useragent } = req;

  const ip = req?.headers["x-forwarded-for"] || null;

  const excludeIpList = JSON.parse(process.env.EXCLUDE_VISIT_IPS);

  if (
    process.env.NODE_ENV === "production" &&
    ip &&
    !excludeIpList.includes(ip)
  ) {
    const visitorData = {
      device: useragent.source,
      userId,
      unloggedUserId,
      browser: useragent.browser,
      browser: useragent.browser,
    };

    let date = new Date(Date.now());
    let year = date.getFullYear();
    let month = String(date.getMonth() + 1).padStart(2, "0");
    let day = String(date.getDate()).padStart(2, "0");

    date = new Date(`${year}-${month}-${day}`);

    const lastVisit = await Visit.findOne({
      userId,
      unloggedUserId,
      createdAt: { $gt: date },
    });

    if (!lastVisit) {
      const response = await axios.get(
        `https://ipinfo.io/${ip}/json?token=${process.env.IPINFO_TOKEN}`
      );

      if (response?.data?.country) {
        const { country, city } = response.data;
        visitorData.country = country;
        visitorData.city = city;
      }
      await Visit.create(visitorData);
    }
    next();
  } else {
    next();
  }
};

module.exports = createVisit;

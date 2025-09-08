const analyticsDatesList = require("../data/analytics_date_list");

const addMissingAnalytics = (list, limit) => {
  const dates = analyticsDatesList(limit);

  dates.forEach((date) => {
    let exist = false;
    for (let e of list) {
      if (date === e.date) {
        exist = true;
        break;
      }
    }

    if (!exist) {
      list.push({ count: 0, date });
    }
  });

  list = list.sort((a, b) => b.date.localeCompare(a.date));
  list = list.slice(0, limit);
  return list.sort((a, b) => a.date.localeCompare(b.date));
};

module.exports = addMissingAnalytics;

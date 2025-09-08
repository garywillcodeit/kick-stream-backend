const analyticsDatesList = (days) => {
  const dates = [];
  const oneDay = 1000 * 60 * 60 * 24;

  const today = Date.now();

  let matchDate = Date.now();

  while (matchDate > today - oneDay * days) {
    let date = new Date(matchDate);
    date = date.toISOString().split("T")[0];
    dates.push(date);

    matchDate = matchDate - oneDay;
  }

  return dates;
};

module.exports = analyticsDatesList;

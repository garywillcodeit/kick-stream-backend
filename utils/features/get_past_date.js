const getPastDate = (period) => {
  let date;

  if (period.includes("Y")) {
    period = parseInt(period);
    date = new Date();
    date.setFullYear(date.getFullYear() - period);
    return date;
  } else if (period.includes("M")) {
    period = parseInt(period);
    date = new Date();
    date.setMonth(date.getMonth() - period);
    return date;
  } else if (period.includes("D")) {
    period = parseInt(period);
    date = new Date();
    date.setDate(date.getDate() - period);
    return date;
  } else if (period.includes("h")) {
    period = 1000 * 60 * 60 * parseInt(period);
    date = Date.now() - period;
    return new Date(date);
  } else if (period.includes("m")) {
    period = 1000 * 60 * parseInt(period);
    date = Date.now() - period;
    return new Date(date);
  } else if (period.includes("s")) {
    period = 1000 * parseInt(period);
    date = Date.now() - period;
    return new Date(date);
  }
};

module.exports = getPastDate;

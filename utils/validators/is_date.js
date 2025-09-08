const isDate = async (date) => {
  if (date instanceof Date) return true;
  else return false;
};

module.exports = isDate;

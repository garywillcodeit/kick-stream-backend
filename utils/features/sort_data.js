const sortByAlphaOrder = (list, data) => {
  return list.sort((a, b) => a[data].localeCompare(b[data]));
};

module.exports = sortByAlphaOrder;

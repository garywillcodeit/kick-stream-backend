const isNumber = (value) => {
  if (typeof parseInt(value) === "number" && !Number.isNaN(parseInt(value))) {
    return true;
  } else {
    return false;
  }
};

module.exports = isNumber;

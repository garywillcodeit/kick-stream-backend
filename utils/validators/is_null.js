const isNull = (data) => {
  if (!data || ["", "0", 0, null, undefined, NaN, [], {}].includes(data))
    return true;
  else if (typeof data === "string" && data.trim().length === 0) return true;

  return false;
};

module.exports = isNull;

const { isValidObjectId } = require("mongoose");

const getValidObjectIds = (ids = []) => {
  if (!Array.isArray(ids)) {
    throw new Error("This property excludedIds is not an array.");
  }

  let newIdsList = ids.map((id) => {
    if (isValidObjectId(id)) {
      return id;
    }
  });

  return newIdsList.filter(Boolean);
};

module.exports = getValidObjectIds;

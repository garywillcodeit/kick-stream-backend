const { isValidObjectId } = require("mongoose");
const { ObjectId } = require("mongoose").Types;

const idToObjectId = (list) => {
  if (list && list.length > 0) {
    list = list.filter(Boolean);

    try {
      let array = [];
      for (let id of list) {
        if (id && (id.toString().startsWith("ad-") || id === "install-pwa")) {
          continue;
        } else if (id && !isValidObjectId(id)) {
          throw "Problem found with a video. Please, refresh the page.";
        } else if (id instanceof ObjectId) {
          array.push(id);
        } else {
          array.push(new ObjectId(id));
        }
      }
      return array;
    } catch (error) {
      throw new Error(error);
    }
  } else return [];
};

module.exports = idToObjectId;

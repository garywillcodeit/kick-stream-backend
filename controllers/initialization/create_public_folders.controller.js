const fs = require("fs");

const createPublicFolders = () => {
  if (!fs.existsSync("public")) fs.linkSync("public");
};

module.exports = createPublicFolders;

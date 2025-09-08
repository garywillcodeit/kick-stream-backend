const fs = require("fs");

const deleteTmpFiles = async (paths) => {
  if (typeof paths === "string") {
    if (fs.existsSync(paths)) {
      fs.unlinkSync(paths);
    }
  } else if (Array.isArray(paths)) {
    paths.forEach((path) => {
      if (fs.existsSync(path)) {
        fs.unlinkSync(path);
      }
    });
  }
};

module.exports = deleteTmpFiles;

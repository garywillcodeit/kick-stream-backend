const fs = require("fs");
const isNull = require("../validators/is_null");

const deleteFilesFromError = (files) => {
  if (!isNull(files)) {
    Object.keys(files).forEach((item) => {
      const path = files[item][0].path;
      if (fs.existsSync(path)) fs.unlinkSync(path);
    });
  }
};

module.exports = deleteFilesFromError;

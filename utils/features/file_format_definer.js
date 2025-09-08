const fileFormatDefiner = (mimetype) => {
  let format;

  switch (mimetype) {
    case "image/jpeg":
      format = "jpg";
      break;
    case "image/png":
      format = "png";
      break;
    case "image/webp":
      format = "webp";
      break;
    case "image/gif":
      format = "gif";
      break;
    case "video/mpeg":
      format = "mpeg";
      break;
    case "video/ogg":
      format = "ogv";
      break;
    case "video/webm":
      format = "webm";
      break;
    case "video/3gpp":
      format = "3gp";
      break;
    case "video/3gpp2":
      format = "3g2";
      break;
    case "video/x-msvideo":
      format = "avi";
      break;
    case "video/mp4":
      format = "mp4";
      break;
    default:
      format = "";
  }

  return format;
};

module.exports = fileFormatDefiner;

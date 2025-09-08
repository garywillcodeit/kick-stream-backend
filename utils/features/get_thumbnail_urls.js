const getCloudfrontSignedUrl = require("../../services/aws/get_signed_url.service");

const getThumbnailUrls = (thumbs, type) => {
  let thumbnails = {};

  if (type === "original") {
    thumbnails = {
      jpeg: getCloudfrontSignedUrl(thumbs?.jpeg),
      webp: getCloudfrontSignedUrl(thumbs?.webp),
    };
  } else if (type === "small") {
    thumbnails = {
      jpegSmall: getCloudfrontSignedUrl(thumbs.jpegSmall),
      webpSmall: getCloudfrontSignedUrl(thumbs.webpSmall),
    };
  } else {
    thumbnails = {
      jpeg: getCloudfrontSignedUrl(thumbs?.jpeg),
      webp: getCloudfrontSignedUrl(thumbs?.webp),
      jpegSmall: getCloudfrontSignedUrl(thumbs.jpegSmall),
      webpSmall: getCloudfrontSignedUrl(thumbs.webpSmall),
    };
  }
  return thumbnails;
};

module.exports = getThumbnailUrls;

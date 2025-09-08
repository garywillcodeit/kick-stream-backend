const getCloudfrontSignedUrl = require("./get_signed_url.service");

module.exports.getUserAvatarUrl = (user) => {
  let urls = {};

  if (user?.avatar?.path) {
    const { jpeg, webp } = user.avatar.path;
    urls.jpeg = jpeg && getCloudfrontSignedUrl(jpeg);
    urls.webp = webp && getCloudfrontSignedUrl(webp);
  }

  return urls;
};

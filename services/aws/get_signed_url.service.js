const { getSignedUrl } = require("@aws-sdk/cloudfront-signer");

const getCloudfrontSignedUrl = (key, tmp = false) => {
  let cdn = tmp ? process.env.TMP_CDN_URL : process.env.CDN_URL;

  return getSignedUrl({
    url: cdn + key,
    dateLessThan: new Date(Date.now() + 1000 * 60 * 60 * 24),
    privateKey: process.env.CLOUDFRONT_PRIVATE_KEY.split(String.raw`\n`).join(
      "\n"
    ),
    keyPairId: process.env.CLOUDFRONT_KEY_PAIR_ID,
  });
};

module.exports = getCloudfrontSignedUrl;

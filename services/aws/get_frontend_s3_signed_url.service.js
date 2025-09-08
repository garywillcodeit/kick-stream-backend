const { S3Client, PutObjectCommand } = require("@aws-sdk/client-s3");
const { getSignedUrl } = require("@aws-sdk/s3-request-presigner");

const { AWS_S3_REGION, AWS_S3_TMP_ACCESS_ID, AWS_S3_TMP_SECRET_KEY } =
  process.env;

const client = new S3Client({
  region: AWS_S3_REGION,
  credentials: {
    accessKeyId: AWS_S3_TMP_ACCESS_ID,
    secretAccessKey: AWS_S3_TMP_SECRET_KEY,
  },
});

const getFrontendS3SignedUrl = async (key, size) => {
  const params = {
    Bucket: process.env.AWS_S3_TMP_BUCKET,
    ContentLength: size,
    Key: key,
  };

  const command = new PutObjectCommand(params);
  return await getSignedUrl(client, command, { expiresIn: 60 });
};

module.exports = getFrontendS3SignedUrl;

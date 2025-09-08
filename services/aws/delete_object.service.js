const { DeleteObjectsCommand } = require("@aws-sdk/client-s3");
const s3Client = require("../../utils/data/s3_client");
const client = s3Client();

const deleteObjectAWS = async (keys) => {
  keys = keys.map((e) => e && { Key: e }).filter(Boolean);

  if (keys.length > 0) {
    const input = {
      Bucket: process.env.AWS_S3_BUCKET,
      Delete: {
        Objects: keys,
      },
    };

    const command = new DeleteObjectsCommand(input);
    await client.send(command);
  }
};

module.exports = deleteObjectAWS;

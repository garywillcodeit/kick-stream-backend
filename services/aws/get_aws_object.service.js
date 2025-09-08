const { GetObjectCommand } = require("@aws-sdk/client-s3");
const s3Client = require("../../utils/data/s3_client");
const client = s3Client();
const path = require("path");
const fs = require("fs");
const getRandomId = require("../../utils/get_random_id");

const getAWSObjectService = async (key) => {
  const id = getRandomId(60);
  let format = key.split(".").pop();
  const outputPath = path.join(__dirname, `../../../tmp/${id}.${format}`);

  try {
    const input = {
      Bucket: process.env.AWS_S3_BUCKET,
      Key: key,
    };

    const command = new GetObjectCommand(input);
    const object = await client.send(command);

    await new Promise((resolve, reject) => {
      object.Body.pipe(fs.createWriteStream(outputPath))
        .on("error", reject)
        .on("close", resolve);
    });

    return outputPath;
  } catch (error) {
    throw new Error(error);
  }
};

module.exports = getAWSObjectService;

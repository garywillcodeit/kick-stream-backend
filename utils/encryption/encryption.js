const crypto = require("crypto");
const algorithm = process.env.CRYPTO_ALGO;
const key = process.env.CRYPTO_KEY;
const initVector = Buffer.from(process.env.INIT_VECTOR, "hex");

module.exports.encryptData = (data) => {
  const cipher = crypto.createCipheriv(algorithm, key, initVector);
  let encryptedData = cipher.update(data, "utf8", "base64");
  encryptedData += cipher.final("base64");
  return encryptedData;
};

module.exports.decryptData = (data) => {
  const decipher = crypto.createDecipheriv(algorithm, key, initVector);
  let decryptedData = decipher.update(data, "base64", "utf8");
  decryptedData += decipher.final("utf8");
  return decryptedData;
};

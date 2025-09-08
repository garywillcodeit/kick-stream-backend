const nodemailer = require("nodemailer");

const emailTransporter = () => {
  return nodemailer.createTransport({
    pool: true,
    host: "smtp.ionos.fr",
    port: 465,
    secure: true,
    tls: {
      rejectUnauthorized: true,
      minVersion: "TLSv1.2",
    },
    auth: {
      user: process.env.KICK_STREAM_CONTACT_EMAIL,
      pass: process.env.KICK_STREAM_CONTACT_PASSWORD,
    },
  });
};

module.exports = emailTransporter;

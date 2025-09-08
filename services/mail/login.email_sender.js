const fs = require("fs");
const path = require("path");
const emailTransporter = require("./transporter.email");

const loginEmailSender = async (user, req) => {
  const { useragent } = req;

  try {
    let emailHtml = path.join(
      __dirname,
      "../../utils/mail_html_canvas/login-mail.html"
    );

    let emailText = path.join(
      __dirname,
      "../../utils/mail_text_canvas/login-mail.txt"
    );

    const date = new Date(Date.now()).toLocaleDateString();
    const hour = new Date(Date.now()).toLocaleTimeString();

    emailHtml = fs
      .readFileSync(emailHtml, "utf-8")
      .replace("[USERNAME]", user.username)
      .replace("[DATE]", date)
      .replace("[HOUR]", hour)
      .replace("[DEVICE]", useragent.platform + " - " + useragent.os);

    emailText = fs
      .readFileSync(emailText, "utf-8")
      .replace("[USERNAME]", user.username)
      .replace("[DATE]", date)
      .replace("[HOUR]", hour)
      .replace("[DEVICE]", useragent.platform + " - " + useragent.os);

    const transporter = emailTransporter();

    const message = {
      from: `Kick Stream <${process.env.KICK_STREAM_CONTACT_EMAIL}>`,
      to: user.email,
      subject: "New login to Kick Stream",
      html: emailHtml,
      text: emailText,
    };

    return await transporter.sendMail(message);
  } catch (error) {
    throw new Error(error);
  }
};

module.exports = loginEmailSender;

const fs = require("fs");
const path = require("path");
const emailTransporter = require("./transporter.email");

const suspendPermanentlyEmailSender = async (data) => {
  const { username, email } = data;

  try {
    let emailHtml = path.join(
      __dirname,
      "../../utils/mail_html_canvas/suspend_account_permanently.html"
    );

    let emailText = path.join(
      __dirname,
      "../../utils/mail_text_canvas/suspend_account_permanently.txt"
    );

    emailHtml = fs
      .readFileSync(emailHtml, "utf-8")
      .replace("[USERNAME]", username);

    emailText = fs
      .readFileSync(emailText, "utf-8")
      .replace("[USERNAME]", username);

    const transporter = emailTransporter();

    const message = {
      from: `Kick Stream <${process.env.KICK_STREAM_CONTACT_EMAIL}>`,
      to: email,
      subject: "Suspension of your account - Kick Stream",
      html: emailHtml,
      text: emailText,
    };

    return await transporter.sendMail(message);
  } catch (error) {
    throw new Error(error);
  }
};

module.exports = suspendPermanentlyEmailSender;

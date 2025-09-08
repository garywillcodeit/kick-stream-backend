const fs = require("fs");
const path = require("path");
const emailTransporter = require("./transporter.email");

const parentDir = path.join(__dirname, "..");

const resetPasswordEmail = async (data) => {
  const { email, username, url } = data;

  try {
    let emailHtml = path.join(
      __dirname,
      "../../utils/mail_html_canvas/reset-password-mail-request.html"
    );

    let emailText = path.join(
      __dirname,
      "../../utils/mail_text_canvas/reset-password-mail-request.txt"
    );

    emailHtml = fs
      .readFileSync(emailHtml, "utf-8")
      .replace("[USERNAME]", username)
      .replace("[LINK TO RESET PASSWORD PAGE]", url);

    emailText = fs
      .readFileSync(emailText, "utf-8")
      .replace("[USERNAME]", username)
      .replace("[LINK TO RESET PASSWORD PAGE]", url);

    const transporter = emailTransporter();
    const message = {
      from: `Kick Stream <${process.env.KICK_STREAM_CONTACT_EMAIL}>`,
      to: email,
      subject: "Password reset request",
      html: emailHtml,
      text: emailText,
    };

    return await transporter.sendMail(message);
  } catch (error) {
    throw new Error(error);
  }
};

module.exports = resetPasswordEmail;

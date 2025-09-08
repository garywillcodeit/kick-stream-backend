const fs = require("fs");
const path = require("path");
const emailTransporter = require("./transporter.email");

const deleteAccountVerificationCode = async (user, code) => {
  const { username, email } = user;

  try {
    let emailHtml = path.join(
      __dirname,
      "../../utils/mail_html_canvas/delete_account_code.html"
    );

    let emailText = path.join(
      __dirname,
      "../../utils/mail_text_canvas/delete_account_code.txt"
    );

    emailHtml = fs
      .readFileSync(emailHtml, "utf-8")
      .replace("[USERNAME]", username)
      .replace("[CODE]", code);

    emailText = fs
      .readFileSync(emailText, "utf-8")
      .replace("[USERNAME]", username)
      .replace("[CODE]", code);

    const transporter = emailTransporter();

    const message = {
      from: `Kick Stream <${process.env.KICK_STREAM_CONTACT_EMAIL}>`,
      to: email,
      subject: "Verification code for account deleting",
      html: emailHtml,
      text: emailText,
    };

    return await transporter.sendMail(message);
  } catch (error) {
    throw new Error(error);
  }
};

module.exports = deleteAccountVerificationCode;

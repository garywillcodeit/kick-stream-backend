const fs = require("fs");
const path = require("path");
const emailTransporter = require("./transporter.email");

const confirmUpdateEmailSenderEmail = async (user) => {
  const { email, username } = user;

  try {
    let emailHtml = path.join(
      __dirname,
      "../../utils/mail_html_canvas/update-user-email-confirm.html"
    );

    let emailText = path.join(
      __dirname,
      "../../utils/mail_text_canvas/update-user-email-confirm.txt"
    );

    emailHtml = fs
      .readFileSync(emailHtml, "utf-8")
      .replace("[USERNAME]", username)
      .replace("[NEW EMAIL]", email);

    emailText = fs
      .readFileSync(emailText, "utf-8")
      .replace("[USERNAME]", username)
      .replace("[NEW EMAIL]", email);

    const transporter = emailTransporter();

    const message = {
      from: `Kick Stream <${process.env.KICK_STREAM_CONTACT_EMAIL}>`,
      to: email,
      subject: "Confirmation of email update",
      html: emailHtml,
      text: emailText,
    };

    return await transporter.sendMail(message);
  } catch (error) {
    throw new Error(error);
  }
};

module.exports = confirmUpdateEmailSenderEmail;

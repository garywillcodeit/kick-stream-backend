const fs = require("fs");
const path = require("path");
const emailTransporter = require("./transporter.email");

const commentRejectionEmailSender = async (data) => {
  const { username, email, title, reason, comment } = data;

  try {
    let emailHtml = path.join(
      __dirname,
      "../../utils/mail_html_canvas/comment_rejection_email.html"
    );

    let emailText = path.join(
      __dirname,
      "../../utils/mail_text_canvas/comment_rejection_email.txt"
    );

    emailHtml = fs
      .readFileSync(emailHtml, "utf-8")
      .replace("[USERNAME]", username)
      .replace("[COMMENT]", comment)
      .replace("[VIDEO TITLE]", title)
      .replace("[DELETION REASON]", reason);

    emailText = fs
      .readFileSync(emailText, "utf-8")
      .replace("[USERNAME]", username)
      .replace("[COMMENT]", comment)
      .replace("[VIDEO TITLE]", title)
      .replace("[DELETION REASON]", reason);

    const transporter = emailTransporter();

    const message = {
      from: `Kick Stream <${process.env.KICK_STREAM_CONTACT_EMAIL}>`,
      to: email,
      subject: "Deletion of your comment - Kick Stream",
      html: emailHtml,
      text: emailText,
    };

    return await transporter.sendMail(message);
  } catch (error) {
    throw new Error(error);
  }
};

module.exports = commentRejectionEmailSender;

const fs = require("fs");
const path = require("path");
const emailTransporter = require("./transporter.email");
const getRandomIndex = require("../../utils/features/get_random_index");
const motivationalMessages = require("../../utils/data/motivational_messages");

const newCommentEmailSender = async (data) => {
  const { authorName, creatorName, email, comment } = data;

  try {
    let emailHtml = path.join(
      __dirname,
      "../../utils/mail_html_canvas/new_comment_email.html"
    );

    let emailText = path.join(
      __dirname,
      "../../utils/mail_text_canvas/new_comment_email.txt"
    );

    emailHtml = fs
      .readFileSync(emailHtml, "utf-8")
      .replace("[CREATOR USERNAME]", creatorName)
      .replace("[AUTHOR USERNAME]", authorName)
      .replace("[COMMENT]", comment);

    emailText = fs
      .readFileSync(emailText, "utf-8")
      .replace("[CREATOR USERNAME]", creatorName)
      .replace("[AUTHOR USERNAME]", authorName)
      .replace("[COMMENT]", comment);

    const transporter = emailTransporter();

    const message = {
      from: `Kick Stream <${process.env.KICK_STREAM_CONTACT_EMAIL}>`,
      to: email,
      subject: "New comment 💬 - Kick Stream",
      html: emailHtml,
      text: emailText,
    };

    return await transporter.sendMail(message);
  } catch (error) {
    throw new Error(error);
  }
};

module.exports = newCommentEmailSender;

const fs = require("fs");
const path = require("path");
const emailTransporter = require("./transporter.email");
const getRandomIndex = require("../../utils/features/get_random_index");
const motivationalMessages = require("../../utils/data/motivational_messages");

const newFollowerEmailSender = async (data) => {
  const { followerName, followedName, email } = data;

  const msg = getRandomIndex(motivationalMessages);

  try {
    let emailHtml = path.join(
      __dirname,
      "../../utils/mail_html_canvas/new_follower_email.html"
    );

    let emailText = path.join(
      __dirname,
      "../../utils/mail_text_canvas/new_follower_email.txt"
    );

    emailHtml = fs
      .readFileSync(emailHtml, "utf-8")
      .replace("[FOLLOWED USERNAME]", followedName)
      .replace("[FOLLOWER USERNAME]", followerName)
      .replace("[MESSAGE]", msg);

    emailText = fs
      .readFileSync(emailText, "utf-8")
      .replace("[FOLLOWED USERNAME]", followedName)
      .replace("[FOLLOWER USERNAME]", followerName)
      .replace("[MESSAGE]", msg);

    const transporter = emailTransporter();

    const message = {
      from: `Kick Stream <${process.env.KICK_STREAM_CONTACT_EMAIL}>`,
      to: email,
      subject: "New follower 🎉 - Kick Stream",
      html: emailHtml,
      text: emailText,
    };

    return await transporter.sendMail(message);
  } catch (error) {
    throw new Error(error);
  }
};

module.exports = newFollowerEmailSender;

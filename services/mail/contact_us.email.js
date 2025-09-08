const fs = require("fs");
const path = require("path");
const emailTransporter = require("./transporter.email");

const contactUsEmail = async (data) => {
  try {
    let { name, email, subject, body } = data;

    if (body.includes("\r\n")) {
      body = body.replaceAll("\r\n", "<br/>");
    }

    // EMAIL TO ADMIN
    let emailHtmlToAdmin = path.join(
      __dirname,
      "../../utils/mail_html_canvas/contact_us_email_to_admin.html"
    );

    let emailTextToAdmin = path.join(
      __dirname,
      "../../utils/mail_text_canvas/contact_us_email_to_admin.txt"
    );

    emailHtmlToAdmin = fs
      .readFileSync(emailHtmlToAdmin, "utf-8")
      .replace("[USERNAME]", name)
      .replace("[MESSAGE]", body)
      .replaceAll("[USER EMAIL]", email);

    emailTextToAdmin = fs
      .readFileSync(emailTextToAdmin, "utf-8")
      .replace("[USERNAME]", name)
      .replace("[MESSAGE]", body)
      .replaceAll("[USER EMAIL]", email);

    // EMAIL CONFIRMATION TO USER
    let emailHtmlToUser = path.join(
      __dirname,
      "../../utils/mail_html_canvas/contact_us_email_to_user.html"
    );

    let emailTextToUser = path.join(
      __dirname,
      "../../utils/mail_text_canvas/contact_us_email_to_user.txt"
    );

    emailHtmlToUser = fs
      .readFileSync(emailHtmlToUser, "utf-8")
      .replace("[USERNAME]", name)
      .replace("[MESSAGE]", body);

    emailTextToUser = fs
      .readFileSync(emailTextToUser, "utf-8")
      .replace("[USERNAME]", name)
      .replace("[MESSAGE]", body);

    const transporter = emailTransporter();

    const msgToAdmin = {
      from: `Kick Stream <${process.env.KICK_STREAM_CONTACT_EMAIL}>`,
      to: process.env.KICK_STREAM_CONTACT_EMAIL,
      replyTo: email,
      subject,
      html: emailHtmlToAdmin,
      text: emailTextToAdmin,
    };

    const msgToUser = {
      from: `Kick Stream <${process.env.KICK_STREAM_CONTACT_EMAIL}>`,
      to: email,
      subject: "Your message has been sent",
      html: emailHtmlToUser,
      text: emailTextToUser,
    };

    return await Promise.all([
      transporter.sendMail(msgToAdmin),
      transporter.sendMail(msgToUser),
    ]);
  } catch (error) {
    throw new Error(error);
  }
};

module.exports = contactUsEmail;

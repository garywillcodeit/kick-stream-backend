const fs = require("fs");
const path = require("path");
const Ticket = require("../../models/ticket.model");
const emailTransporter = require("./transporter.email");

const accountVerificationEmailSender = async (user) => {
  try {
    let emailHtml = path.join(
      __dirname,
      "../../utils/mail_html_canvas/account_verification_email.html"
    );

    let emailText = path.join(
      __dirname,
      "../../utils/mail_text_canvas/account_verification_email.txt"
    );

    let ticket = await Ticket.findOne({
      userId: user._id.toString(),
      type: "account-verification",
    });

    if (!ticket) {
      ticket = await Ticket.create({
        userId: user._id.toString(),
        type: "account-verification",
      });
    }

    const link =
      process.env.FRONTEND_URL +
      "/verify-account?ticket=" +
      ticket._id.toString();

    emailHtml = fs
      .readFileSync(emailHtml, "utf-8")
      .replace("[USERNAME]", user.firstName)
      .replace("[LINK]", link);

    emailText = fs
      .readFileSync(emailText, "utf-8")
      .replace("[USERNAME]", user.firstName)
      .replace("[LINK]", link);

    const transporter = emailTransporter();

    const message = {
      from: `Kick Stream <${process.env.KICK_STREAM_CONTACT_EMAIL}>`,
      to: user.email,
      subject: "Email address verification",
      html: emailHtml,
      text: emailText,
    };

    return await transporter.sendMail(message);
  } catch (error) {
    throw new Error(error);
  }
};

module.exports = accountVerificationEmailSender;

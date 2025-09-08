const mongoose = require("mongoose");
const { Schema } = mongoose;

const emailDomainSchema = new Schema(
  {
    unloggedUserId: String,
    domain: String,
  },
  {
    timestamps: true,
  }
);

const EmailDomain = mongoose.model("EmailDomain", emailDomainSchema);

module.exports = EmailDomain;

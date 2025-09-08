const Error401 = require("../../errors/error_401.error");
const User = require("../../models/user.model");
const { unhashData } = require("../../utils/encryption/hashing");

const checkPermSuspendedEmail = async (email) => {
  const suspendedEmails = await User.find({ isPermanentlySuspended: true })
    .select("-_id email")
    .lean();

  for (let e of suspendedEmails) {
    const isSuspended = await unhashData(email, e.email);
    if (isSuspended) {
      throw new Error401("This email has been permanently suspended.");
    }
  }
};

module.exports = checkPermSuspendedEmail;

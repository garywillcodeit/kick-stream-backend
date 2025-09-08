const mongoose = require("mongoose");
const checkSuspendedAccount = require("../services/user/check_temp_suspended_account.service");
const { unhashData } = require("../utils/encryption/hashing");
const CredentialsError = require("../errors/credentials.error");
const { Schema } = mongoose;
const jwt = require("jsonwebtoken");

const userSchema = new Schema(
  {
    isFirstLogin: { type: Boolean, default: true },
    email: { type: String, trim: true, unique: true },
    authTokens: [
      {
        authToken: {
          type: String,
          required: true,
        },
      },
    ],
    lastEmailUpdate: Date,
    previousEmail: { type: String, trim: true },
    status: { type: String, trim: true },
    username: { type: String, trim: true, unique: true },
    lastUsernameUpdate: Date,
    password: { type: String, trim: true },
    dateOfBirth: Date,
    termsAcceptance: { type: Boolean, default: false },
    verifiedAccount: { type: Boolean, default: false },
    notifications: {
      login: { type: Boolean, default: true },
      newsletter: { type: Boolean, default: false },
      newComment: { type: Boolean, default: true },
      newFollower: { type: Boolean, default: true },
    },
    avatar: {
      path: {
        jpeg: { type: String, trim: true },
        webp: { type: String, trim: true },
      },
      tmpPath: { type: String, trim: true },
      uploadType: String,
      status: {
        type: String,
        enum: ["waiting-for-upload", "waiting-for-process"],
      },
      updateCount: Number,
      lastUpdate: Date,
    },
    social: {
      onlyfans: { type: String, trim: true },
      mym: { type: String, trim: true },
      instagram: { type: String, trim: true },
      tiktok: { type: String, trim: true },
      snapchat: { type: String, trim: true },
      x: { type: String, trim: true },
      telegram: { type: String, trim: true },
      youtube: { type: String, trim: true },
    },
    website: { type: String, trim: true },
    contactEmail: { type: String, trim: true },
    description: { type: String, trim: true },
    lastVideoUpload: Date,
    isTemporarySuspended: { type: Boolean, default: false },
    isPermanentlySuspended: { type: Boolean, default: false },
    suspensionId: { type: Schema.Types.ObjectId, ref: "Suspension" },
  },
  {
    timestamps: true,
  }
);

userSchema.statics.findUserByCredentials = async (email, password) => {
  const user = await User.findOne({ email });

  if (!user) {
    throw new CredentialsError();
  }

  const isPasswordValid = await unhashData(password, user.password);

  if (!isPasswordValid) {
    throw new CredentialsError();
  }

  await checkSuspendedAccount(user);

  return user;
};

userSchema.statics.verifyToken = async (authToken) => {
  const decodedToken = jwt.verify(authToken, process.env.JWT_SECRET_KEY);
  const user = await User.findOne({
    _id: decodedToken._id,
    "authTokens.authToken": authToken,
  });

  return user;
};

userSchema.methods.generateAndSaveToken = async function () {
  const authToken = jwt.sign(
    { _id: this._id.toString() },
    process.env.JWT_SECRET_KEY,
    { expiresIn: "7d" }
  );
  this.authTokens.push({ authToken });
  await this.save();
  return authToken;
};

const User = mongoose.model("User", userSchema);

module.exports = User;

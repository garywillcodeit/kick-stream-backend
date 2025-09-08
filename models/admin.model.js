const mongoose = require("mongoose");
const { Schema } = mongoose;

const adminSchema = new Schema(
  {
    adminRight: { type: Boolean, default: false },
    email: { type: String, trim: true },
    username: { type: String, trim: true },
    password: { type: String, trim: true },
    avatar: {
      path: { type: String, trim: true },
      newPath: { type: String, trim: true },
      scanned: { type: Boolean, default: false },
      updateCount: { type: Number, default: 0 },
      lastUpdate: Date,
    },
  },
  {
    timestamps: true,
  }
);

const Admin = mongoose.model("Admin", adminSchema);

module.exports = Admin;

const mongoose = require("mongoose");
const { Schema } = mongoose;

const visitSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User" },
    unloggedUserId: { type: String, trim: true },
    city: String,
    country: String,
    device: String,
    browser: String,
  },
  {
    timestamps: true,
  }
);

const Visit = mongoose.model("Visit", visitSchema);

module.exports = Visit;

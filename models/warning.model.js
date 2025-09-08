const mongoose = require("mongoose");
const { Schema } = mongoose;

const warningSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User" },
    type: { type: String, enum: ["video-rejection", "comment-rejection"] },
  },
  {
    timestamps: true,
  }
);

const Warning = mongoose.model("Warning", warningSchema);

module.exports = Warning;

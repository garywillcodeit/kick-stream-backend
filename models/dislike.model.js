const mongoose = require("mongoose");
const { Schema } = mongoose;

const dislikeSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User" },
    unloggedUserId: { type: String, trim: true },
    contentId: { type: Schema.Types.ObjectId, ref: "Content" },
  },
  {
    timestamps: true,
  }
);

const Dislike = mongoose.model("Dislike", dislikeSchema);

module.exports = Dislike;

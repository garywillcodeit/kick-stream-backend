const mongoose = require("mongoose");
const { Schema } = mongoose;

const contentLikeSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User" },
    unloggedUserId: { type: String, trim: true },
    contentId: { type: Schema.Types.ObjectId, ref: "Content" },
  },
  {
    timestamps: true,
  }
);

const ContentLike = mongoose.model("ContentLike", contentLikeSchema);

module.exports = ContentLike;

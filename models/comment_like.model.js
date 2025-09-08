const mongoose = require("mongoose");
const { Schema } = mongoose;

const commentLikeSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User" },
    unloggedUserId: { type: String, trim: true },
    commentId: { type: Schema.Types.ObjectId, ref: "Comment" },
  },
  {
    timestamps: true,
  }
);

const CommentLike = mongoose.model("CommentLike", commentLikeSchema);

module.exports = CommentLike;

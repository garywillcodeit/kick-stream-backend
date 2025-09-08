const mongoose = require("mongoose");
const { Schema } = mongoose;

const followSchema = new Schema(
  {
    followedId: { type: Schema.Types.ObjectId, ref: "User" },
    followerId: { type: Schema.Types.ObjectId, ref: "User" },
  },
  {
    timestamps: true,
  }
);

const Follow = mongoose.model("Follow", followSchema);

module.exports = Follow;

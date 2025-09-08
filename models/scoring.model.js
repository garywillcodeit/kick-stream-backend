const mongoose = require("mongoose");
const { Schema } = mongoose;

const scoringSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User" },
    unloggedUserId: { type: String, trim: true },
    catId: { type: Schema.Types.ObjectId, ref: "Category" },
    score: Number,
  },
  {
    timestamps: true,
  }
);

const Scoring = mongoose.model("Scoring", scoringSchema);

module.exports = Scoring;

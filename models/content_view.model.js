const mongoose = require("mongoose");
const { Schema } = mongoose;

const contentViewSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User" },
    unloggedUserId: { type: String, trim: true },
    contentId: { type: Schema.Types.ObjectId, ref: "Content" },
  },
  {
    timestamps: true,
  }
);

const ContentView = mongoose.model("ContentView", contentViewSchema);

module.exports = ContentView;

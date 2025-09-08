const mongoose = require("mongoose");
const { Schema } = mongoose;

const documentSchema = new Schema(
  {
    title: { type: String, trim: true },
    slug: { type: String, trim: true },
    published: {
      body: { type: String, trim: true },
      updatedAt: { type: Date },
    },
    draft: { body: { type: String, trim: true }, updatedAt: { type: Date } },
  },
  {
    timestamps: true,
  }
);

const Document = mongoose.model("Document", documentSchema);

module.exports = Document;

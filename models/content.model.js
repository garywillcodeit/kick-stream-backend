const mongoose = require("mongoose");
const { Schema } = mongoose;

const contentSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User" },
    adminId: { type: Schema.Types.ObjectId, ref: "Admin" },
    title: { type: String, trim: true },
    status: { type: String, trim: true },
    type: { type: String, trim: true },
    slug: { type: String, trim: true },
    description: { type: String, trim: true },
    videoPath: { type: String, trim: true },
    tmpVideoPath: { type: String, trim: true },
    thumbnails: {
      jpeg: { type: String, trim: true },
      jpegSmall: { type: String, trim: true },
      webp: { type: String, trim: true },
      webpSmall: { type: String, trim: true },
    },
    categories: [{ type: Schema.Types.ObjectId, ref: "Category" }],
    aiCategories: [{ type: Schema.Types.ObjectId, ref: "Category" }],
    lastAiDetection: { type: Date },
    deletedAt: { type: Date },
    originalMimetype: { type: String, trim: true },
    originalSize: Number,
    originalWidth: Number,
    originalHeight: Number,
    processedSize: Number,
    processedWidth: Number,
    processedHeight: Number,
    duration: Number,
    approvedBy: { type: Schema.Types.ObjectId, ref: "Admin" },
    rejectedBy: { type: Schema.Types.ObjectId, ref: "Admin" },
    approvedAt: Date,
    rejectedAt: Date,
    processDate: Date,
    isScanned: { type: Boolean, default: false },
    isInfected: { type: Boolean, default: false },
    adminRejectionReason: { type: String, trim: true },
    pipelineRejectionReason: { type: String, trim: true },
    isAccountSuspended: { type: Boolean, default: false },
  },
  {
    timestamps: true,
  }
);

const Content = mongoose.model("Content", contentSchema);

module.exports = Content;

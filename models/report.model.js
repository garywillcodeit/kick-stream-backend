const mongoose = require("mongoose");
const { Schema } = mongoose;

const reportSchema = new Schema(
  {
    reportedBy: { type: Schema.Types.ObjectId, ref: "User" }, // The user who made the report
    contentId: { type: Schema.Types.ObjectId, ref: "Content" },
    commentId: { type: Schema.Types.ObjectId, ref: "Comment" },
    profileId: { type: Schema.Types.ObjectId, ref: "User" }, // The profile which is reported
    reason: { type: String, trim: true },
    adminReason: { type: String, trim: true },
    reviewedBy: { type: Schema.Types.ObjectId, ref: "Admin" },
    reviewedAt: Date,
  },
  {
    timestamps: true,
  }
);

const Report = mongoose.model("Report", reportSchema);

module.exports = Report;

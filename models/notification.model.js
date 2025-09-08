const mongoose = require("mongoose");
const getPastDate = require("../utils/features/get_past_date");
const {
  Schema,
  Types: { ObjectId },
} = mongoose;

const notificationSchema = new Schema(
  {
    actor: { type: Schema.Types.ObjectId, ref: "User" },
    recipient: { type: Schema.Types.ObjectId, ref: "User" },
    type: String,
  },
  {
    timestamps: true,
  }
);

const Notification = mongoose.model("Notification", notificationSchema);

module.exports = Notification;

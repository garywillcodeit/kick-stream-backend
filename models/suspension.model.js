const mongoose = require("mongoose");
const { Schema } = mongoose;

const suspensionSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User" },
    suspendedAt: Date,
    suspendedBy: { type: Schema.Types.ObjectId, ref: "Admin" },
    reactivatedAt: Date,
    reactivatedBy: { type: Schema.Types.ObjectId, ref: "Admin" },
    autoReactivated: Boolean,
  },
  {
    timestamps: true,
  }
);

const Suspension = mongoose.model("Suspension", suspensionSchema);

module.exports = Suspension;

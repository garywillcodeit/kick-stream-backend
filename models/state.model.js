const mongoose = require("mongoose");
const { Schema } = mongoose;

const stateSchema = new Schema(
  {
    createdBy: { type: Schema.Types.ObjectId, ref: "Admin" },
    lastUpdateBy: { type: Schema.Types.ObjectId, ref: "Admin" },
    name: { type: String, trim: true },
    isActive: { type: Boolean, default: false },
  },
  {
    timestamps: true,
  }
);

const State = mongoose.model("State", stateSchema);

module.exports = State;

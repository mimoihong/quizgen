const mongoose = require("mongoose");

const roomSchema = new mongoose.Schema({
  code: { type: String, unique: true },
  quiz: { type: mongoose.Schema.Types.ObjectId, ref: "Quiz" },
  host: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  players: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
  isActive: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Room", roomSchema);

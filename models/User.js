const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  username: { type: String, required: true },
  password: { type: String, required: true },
  role: { type: String, default: "user" },
  xp: { type: Number, default: 0 },
  coins: { type: Number, default: 0 },
  level: { type: Number, default: 1 },
}, { timestamps: true });

// Tự động cập nhật level theo XP
userSchema.methods.updateLevel = function() {
  let level = 1;
  let xp = this.xp;
  while (xp >= 15 + (level - 1) * 5 && level < 30) {
    xp -= 15 + (level - 1) * 5;
    level++;
  }
  this.level = level;
};

module.exports = mongoose.model("User", userSchema);

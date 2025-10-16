const mongoose = require("mongoose");

const quizSchema = new mongoose.Schema({
  subject: { type: String, required: true },
  grade: { type: Number, required: true },
  topic: { type: String, required: true },
  questions: [
    {
      question: String,
      options: [String],
      answer: String
    }
  ],
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Quiz", quizSchema);

const Quiz = require("../models/Quiz");
const { generateQuestions } = require("../utils/aiGenerator");

exports.generateQuiz = async (req, res) => {
  const { topic, subject, grade } = req.body;

  const existing = await Quiz.findOne({ topic });
  if (existing) return res.send("Quiz đã tồn tại");

  let questions = [];
  try {
    questions = await generateQuestions(topic, subject, grade, 15);
  } catch (err) {
    console.error(err);
    // fallback
    questions = Array.from({ length: 15 }, (_, i) => ({
      question: `Câu ${i + 1}: ${topic}?`,
      options: ["A", "B", "C", "D"],
      answer: "A",
    }));
  }

  const quiz = new Quiz({
    subject,
    grade,
    topic,
    questions,
    createdBy: req.user ? req.user._id : null,
  });

  await quiz.save();
  res.redirect(`/api/quiz/play/${quiz._id}`);
};

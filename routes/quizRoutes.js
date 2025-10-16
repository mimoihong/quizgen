const express = require("express");
const router = express.Router();
const { generateQuiz, playQuiz } = require("../controllers/quizController");
const auth = require("../middleware/authMiddleware");

router.post("/generate", auth, generateQuiz); // 🔒 chỉ cho người đăng nhập
router.get("/play/:id", auth, playQuiz);

module.exports = router;

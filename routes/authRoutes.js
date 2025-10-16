const express = require("express");
const router = express.Router();
const { register, login } = require("../controllers/authController");

router.get("/login", (req, res) => {
  res.render("login", { title: "Đăng nhập", error: null, user: null });
});
router.get("/register", (req, res) => res.render("register"));
router.post("/register", register);
router.post("/login", login);
router.post("/logout", (req, res) => {
  res.clearCookie("token");
  res.redirect("/");
});

module.exports = router;

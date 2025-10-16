const User = require("../models/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// Register
exports.register = async (req, res) => {
  try {
    const { email, password } = req.body;
    const existing = await User.findOne({ email });
    if (existing) {
      return res.render("register", { error: "Email đã tồn tại!" });
    }

    const username = email.split("@")[0];
    const hashed = await bcrypt.hash(password, 10);

    const user = await User.create({
      email,
      username,
      password: hashed,
      role: "user",
      xp: 0,
      coins: 0,
      level: 1,
    });

    // Tạo token và tự đăng nhập
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "1d" });
    res.cookie("token", token, { httpOnly: true });
    res.redirect("/");
  } catch (err) {
    console.error(err);
    res.render("register", { error: "Lỗi hệ thống!" });
  }
};

// Login
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.render("login", { error: "Không tìm thấy tài khoản!" });

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.render("login", { error: "Sai mật khẩu!" });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "1d" });
    res.cookie("token", token, { httpOnly: true });
    res.redirect("/");
  } catch (err) {
    console.error(err);
    res.render("login", { error: "Lỗi hệ thống!" });
  }
};

// Logout
exports.logout = (req, res) => {
  res.clearCookie("token");
  res.redirect("/");
};

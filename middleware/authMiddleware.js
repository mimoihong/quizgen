const jwt = require("jsonwebtoken");
const User = require("../models/User");

module.exports = async function (req, res, next) {
  try {
    const token = req.cookies.token;
    if (!token) return res.redirect("/api/auth/login");

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(decoded.id).select("username role");
    next();
  } catch (err) {
    console.error(err);
    res.redirect("/api/auth/login");
  }
};

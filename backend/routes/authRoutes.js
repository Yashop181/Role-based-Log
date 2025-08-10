const express = require("express");
const { register, login } = require("../controllers/authController");
const authMiddleware = require("../middlewares/authMiddleware");

const router = express.Router();

router.post("/register", register);
router.post("/login", login);

// Example protected routes
router.get("/admin", authMiddleware(["admin"]), (req, res) => {
  res.json({ message: "Welcome Admin" });
});

router.get("/user", authMiddleware(["user", "admin"]), (req, res) => {
  res.json({ message: "Welcome User" });
});

module.exports = router;

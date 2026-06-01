const express = require("express");
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const router = express.Router();
const JWT_SECRET = "your_secret_here";

// SIGNUP
router.post("/signup", async (req, res) => {
  const { name, email, password } = req.body;
  try {
    const existingUser = await User.findOne({ email: email.trim() });
    if (existingUser) return res.status(400).send("Email already registered");

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({ name, email: email.trim(), password: hashedPassword });
    await user.save();
    return res.status(201).send("User registered successfully");
  } catch (err) {
    console.error(err);
    return res.status(500).send("Error registering user");
  }
});

// LOGIN
router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email: email.trim() });
    if (!user) return res.status(404).send("User not found");

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).send("Wrong password");

    const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: "1d" });

    return res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        votedElections: user.votedElections || [],
      },
    });
  } catch (err) {
    console.error(err);
    return res.status(500).send("Error logging in");
  }
});

module.exports = router;
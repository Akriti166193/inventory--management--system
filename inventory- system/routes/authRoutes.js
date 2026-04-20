const express = require("express");
const router = express.Router();
const User = require("../models/User");

// REGISTER
router.post("/register", async (req, res) => {
  try {
    const user = new User({
      email: req.body.email,
      password: req.body.password
    });

    await user.save();
    res.json({ message: "Registered successfully" });

  } catch (err) {
    console.log(err);
    res.json({ message: "Register failed" });
  }
});

// LOGIN
router.post("/login", async (req, res) => {
  try {
    const user = await User.findOne({ email: req.body.email });

    if (!user) {
      return res.json({ message: "User not found" });
    }

    if (user.password !== req.body.password) {
      return res.json({ message: "Wrong password" });
    }

    res.json({ message: "Login successful" });

  } catch (err) {
    console.log(err);
    res.json({ message: "Login failed" });
  }
});

module.exports = router;
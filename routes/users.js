const express = require("express");
const router = express.Router();
const { users } = require("../data");

// Task 6: Register user
router.post("/register", (req, res) => {
  users.push(req.body);
  res.send("User registered successfully");
});

// Task 7: Login user (SAFE VERSION)
router.post("/login", (req, res) => {
  const { username, password } = req.body;

  const user = users.find(
    u => u && u.username === username && u.password === password
  );

  if (user) {
    res.send("Login successful");
  } else {
    res.status(401).send("Invalid credentials");
  }
});

module.exports = router;

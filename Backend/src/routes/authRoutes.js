const express = require("express");

const router = express.Router();

let admins = [
  {
    email: "admin@gmail.com",
    password: "123456",
  },
];

router.post("/register", async (req, res) => {

  const { email, password } = req.body;

  admins.push({
    email,
    password,
  });

  res.json({
    message: "Admin registered successfully",
  });

});

router.post("/login", async (req, res) => {

  const { email, password } = req.body;

  const admin = admins.find(
    (a) =>
      a.email === email &&
      a.password === password
  );

  if (!admin) {

    return res.status(400).json({
      message: "Invalid credentials",
    });

  }

  res.json({
    token: "demo-token",
    message: "Login successful",
  });

});

module.exports = router;
const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const path = require("path");
const fs = require("fs");
require("dotenv").config();

router.get("/lesson", (req, res) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ message: "Token missing" });

  const token = authHeader.split(" ")[1];

  try {
    require("dotenv").config();
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const dataPath = path.join(__dirname, "../data/data.json");
    const lessons = JSON.parse(fs.readFileSync(dataPath, "utf-8"));

    res.setHeader("Content-Type", "application/json");
    return res.json(lessons);
  } catch (err) {
    console.error("JWT verification failed", err);
    return res.status(401).json({ message: "Invalid token" });
  }
});

module.exports = router;

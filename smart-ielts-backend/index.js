const express = require("express");
const cors = require("cors");
const jwt = require("jsonwebtoken");
const bodyParser = require("body-parser");
const fs = require("fs");
require("dotenv").config();
const lessonRoutes = require("./routes/lesson");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(bodyParser.json());
app.use("/", lessonRoutes);

const hardcodedUser = {
  username: "mobileuser",
  password: "ieltsmobile",
};

app.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (
    username === hardcodedUser.username &&
    password === hardcodedUser.password
  ) {
    const token = jwt.sign({ username }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });
    res.json({ token });
  } else {
    res.status(401).json({ error: "Invalid credentials" });
  }
});

const verifyToken = (req, res, next) => {
  const bearerHeader = req.headers["authorization"];
  if (typeof bearerHeader !== "undefined") {
    const token = bearerHeader.split(" ")[1];
    jwt.verify(token, process.env.JWT_SECRET, (err, data) => {
      if (err) {
        res.status(403).json({ error: "Invalid token" });
      } else {
        req.user = data;
        next();
      }
    });
  } else {
    res.status(403).json({ error: "Token required" });
  }
};

// app.get("/lesson", verifyToken, (req, res) => {
//   const data = JSON.parse(fs.readFileSync("./data/data.json"));
//   res.json(data.lesson);
// });

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

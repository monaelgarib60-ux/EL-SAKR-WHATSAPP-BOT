require("dotenv").config();

const express = require("express");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    name: "EL SAKR BOT",
    status: "online",
    message: "البوت جاهز للعمل 🦅"
  });
});

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("EL SAKR BOT started on port " + PORT);
});
require("dotenv").config();

const express = require("express");
const { processMessage } = require("./bot");
const config = require("./config");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    bot: config.botName,
    status: "online",
    version: config.version
  });
});

app.post("/chat", async (req, res) => {
  try {
    const message = req.body.message;

    if (!message) {
      return res.status(400).json({
        error: "Message is required"
      });
    }

    const reply = await processMessage(message);

    res.json({ reply });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: "Something went wrong"
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`${config.botName} is running on port ${PORT}`);
});
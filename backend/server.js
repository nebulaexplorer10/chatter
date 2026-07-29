const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 5001;

const messages = [];

app.use(cors());
app.use(express.json());

app.get("/api/messages", (req, res) => {
  res.json(messages);
});

app.post("/api/messages", (req, res) => {
  const { username, message } = req.body;

  if (!username || !message) {
    return res.status(400).json({ error: "username and message are required" });
  }

  const entry = { username, message };
  messages.push(entry);
  if (messages.length > 10) {
    messages.splice(0, messages.length - 10);
  }

  res.status(201).json({ status: "ok", data: entry });
});

app.listen(PORT, () => {
  console.log(`Chatter server running on http://localhost:${PORT}`);
});
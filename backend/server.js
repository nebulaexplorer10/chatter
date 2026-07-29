const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors());
app.use(express.json());

app.post("/api/messages", (req, res) => {
  const { username, message } = req.body;

  if (!username || !message) {
    return res.status(400).json({ error: "username and message are required" });
  }

  res.status(201).json({
    status: "ok",
    data: { username, message },
  });
});

app.listen(PORT, () => {
  console.log(`Chatter server running on http://localhost:${PORT}`);
});
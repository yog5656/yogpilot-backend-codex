require("dotenv").config();

const express = require("express");
const cors = require("cors");
const OpenAI = require("openai");

const requestLogger = require("./middleware/logger");
const errorHandler = require("./middleware/errorHandler");

const app = express();
const PORT = process.env.PORT || 5000;

// ✅ OpenAI
const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// ✅ Middleware
app.use(
  cors({
    origin: "*"
  })
);
app.use(express.json());
app.use(requestLogger);

// ✅ Test route
app.get("/", (req, res) => {
  res.status(200).json({
    message: "YogPilot backend is running ✅"
  });
});

// ✅ AI route (NO DATABASE)
app.post("/ask-ai", async (req, res) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({
        error: "Message missing"
      });
    }

    const response = await client.responses.create({
      model: "gpt-4.1-mini",
      input: message,
    });

    const replyText = response.output[0].content[0].text;

    res.json({
      reply: replyText
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({
      error: "Server error"
    });
  }
});

// ✅ 404 route
app.use((req, res) => {
  res.status(404).json({
    error: "Route not found."
  });
});

// ✅ Error handler
app.use(errorHandler);

// ✅ Server start
app.listen(PORT, () => {
  console.log(`Server chal raha hai http://localhost:${PORT}`);
});
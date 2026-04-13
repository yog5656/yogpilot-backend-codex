const OpenAI = require("openai");

if (!process.env.OPENAI_API_KEY) {
  console.warn("OPENAI_API_KEY is missing. AI requests will fail until it is configured.");
}

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

module.exports = openai;

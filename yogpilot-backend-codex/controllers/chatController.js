const mongoose = require("mongoose");

const Chat = require("../models/Chat");
const openai = require("../config/openai");

const askAI = async (req, res, next) => {
  try {
    const { message, userId } = req.body;

    const response = await openai.responses.create({
      model: "gpt-4.1-mini",
      input: message
    });

    const reply = response.output_text || "No response was generated.";

    const savedChat = await Chat.create({
      userId: userId || undefined,
      message,
      reply
    });

    res.status(200).json({
      reply,
      chatId: savedChat._id
    });
  } catch (error) {
    if (error.status) {
      return res.status(error.status).json({
        error: error.message || "OpenAI request failed."
      });
    }

    next(error);
  }
};

const getChats = async (req, res, next) => {
  try {
    const { userId } = req.query;
    const filter = {};

    if (userId && !mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({
        error: "The 'userId' query parameter must be a valid MongoDB ObjectId."
      });
    }

    if (userId) {
      filter.userId = userId;
    }

    const chats = await Chat.find(filter).sort({ createdAt: -1 });

    res.status(200).json(chats);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  askAI,
  getChats
};

const express = require("express");

const { askAI, getChats } = require("../controllers/chatController");
const validateAskAi = require("../middleware/validateAskAi");

const router = express.Router();

router.post("/ask-ai", validateAskAi, askAI);
router.get("/chats", getChats);

module.exports = router;

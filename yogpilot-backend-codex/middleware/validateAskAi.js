const mongoose = require("mongoose");

const validateAskAi = (req, res, next) => {
  const { message, userId } = req.body;

  if (!message || typeof message !== "string" || !message.trim()) {
    return res.status(400).json({
      error: "The 'message' field is required and must be a non-empty string."
    });
  }

  if (userId && !mongoose.Types.ObjectId.isValid(userId)) {
    return res.status(400).json({
      error: "The 'userId' field must be a valid MongoDB ObjectId when provided."
    });
  }

  req.body.message = message.trim();
  next();
};

module.exports = validateAskAi;

// src/routes/messageRoutes.js
import express from "express";
import { sendMessage, getMessages, markAsRead, markFromSenderAsRead  } from "../controllers/messageController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, sendMessage);
router.get("/:userId", protect, getMessages);
router.put("/read", protect, markAsRead);
// Mark messages from specific sender as read
router.put("/read/from/:senderId", protect, markFromSenderAsRead);

// ✅ New: Mark a specific message as read via /:messageId/read
router.put("/:messageId/read", protect, async (req, res, next) => {
  try {
    const { messageId } = req.params;
    req.body.messageId = messageId; // reuse your existing markAsRead logic
    return markAsRead(req, res, next);
  } catch (err) {
    next(err);
  }
});

export default router;

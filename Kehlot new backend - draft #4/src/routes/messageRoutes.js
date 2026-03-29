import express from "express";
import { protect } from "../middlewares/authMiddleware.js";
import { sendMessage, getMessages, getConversations, deleteMessage, getMessageById, copyMessage, deleteConversation } from "../controllers/messageController.js";

const router = express.Router();

// Send message
router.post("/", protect, sendMessage);

// Get list of conversations (unique counterpart entries with last message)
router.get("/conversations", protect, getConversations);

// Get conversation messages between current user and another user/provider
// Use simple param names here (some router/path-to-regexp versions do not support
// inline regex groups). Validate numeric IDs inside the controller if needed.
// Fetch single message content (for copy-to-clipboard or previewing a message)
router.get("/:id/content", protect, getMessageById);
// Create a copy of an existing message within the same conversation (duplicates content)
router.post("/:id/copy", protect, copyMessage);

router.get("/thread/:otherId", protect, getMessages);
router.get("/:providerId", protect, getMessages);

// Delete entire conversation (all messages between current user and otherId)
router.delete("/thread/:otherId", protect, deleteConversation);

// Delete a message by id (validate numeric id inside controller)
router.delete("/:id", protect, deleteMessage);

export default router;

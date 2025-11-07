// src/controllers/messageController.js
import Message from "../models/Message.js";
import asyncHandler from "express-async-handler";

// Send a message
export const sendMessage = asyncHandler(async (req, res) => {
  const { receiver, content, type } = req.body;

  const message = await Message.create({
    sender: req.user._id,
    receiver,
    content,
    type,
  });

  res.status(201).json(message);
});

// Get all messages between two users (chat thread)
export const getMessages = asyncHandler(async (req, res) => {
  const { userId } = req.params;

  const messages = await Message.find({
    $or: [
      { sender: req.user._id, receiver: userId },
      { sender: userId, receiver: req.user._id },
    ],
  }).sort({ createdAt: 1 });

  res.json(messages);
});



// // Mark all messages for logged-in user as read
// export const markAsRead = asyncHandler(async (req, res) => {
//   const result = await Message.updateMany(
//     { receiver: req.user._id, read: false },   // ✅ Only unread ones
//     { $set: { read: true } }
//   );

//   res.json({
//     success: true,
//     updatedCount: result.modifiedCount,
//     message: "All messages marked as read",
//   });
// });

// Mark all messages as read
export const markAsRead = asyncHandler(async (req, res) => {
  const result = await Message.updateMany(
    { receiver: req.user._id, read: false },
    { $set: { read: true } }
  );

  res.json({
    success: true,
    updatedCount: result.modifiedCount,
    message: "All messages marked as read",
  });
});

// Mark messages from a specific sender as read
export const markFromSenderAsRead = asyncHandler(async (req, res) => {
  const senderId = req.params.senderId;

  const result = await Message.updateMany(
    { sender: senderId, receiver: req.user._id, read: false },  // ✅ Only unread ones from that sender
    { $set: { read: true } }
  );

  res.json({
    success: true,
    updatedCount: result.modifiedCount,
    message: `Messages from sender ${senderId} marked as read`,
  });
});



import Notification from "../models/Notification.js";
import User from "../models/User.js";   // needed for broadcast
import asyncHandler from "express-async-handler";

// Create a notification (single)
export const createNotification = asyncHandler(async (req, res) => {
  const { user, type, content, metadata } = req.body;
  const notification = await Notification.create({ user, type, content, metadata });
  res.status(201).json(notification);
});

// Get all notifications for logged-in user
export const getMyNotifications = asyncHandler(async (req, res) => {
  const notifications = await Notification.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json(notifications);
});

// Mark one notification as read
export const markAsRead = asyncHandler(async (req, res) => {
  const notification = await Notification.findById(req.params.id);
  if (!notification) {
    res.status(404);
    throw new Error("Notification not found");
  }
  notification.read = true;
  await notification.save();
  res.json({ success: true, notification });
});

// Mark all as read for user
export const markAllAsRead = asyncHandler(async (req, res) => {
  await Notification.updateMany({ user: req.user._id, read: false }, { $set: { read: true } });
  res.json({ success: true, message: "All notifications marked as read" });
});

// Broadcast notification to all students
export const createBroadcastNotification = asyncHandler(async (req, res) => {
  const { type, content, metadata } = req.body;
  const students = await User.find({ role: "student" }).select("_id");
  if (!students.length) {
    return res.status(404).json({ success: false, message: "No students found" });
  }
  const notifications = students.map(student => ({
    user: student._id,
    type,
    content,
    metadata,
  }));
  await Notification.insertMany(notifications);
  res.status(201).json({ success: true, count: students.length, message: "Broadcast sent to all students" });
});

//  Reusable notification function (to call from jobs/applications)
export const createUserNotification = async ({ userId, type, content, metadata }) => {
  return await Notification.create({ user: userId, type, content, metadata });
};

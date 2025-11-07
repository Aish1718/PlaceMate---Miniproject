// src/routes/notificationRoutes.js
import express from "express";
import {
  createNotification,
  getMyNotifications,
  markAsRead,
  markAllAsRead,
  createBroadcastNotification   
} from "../controllers/notificationController.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

// Admin can create notifications for users
router.post("/", protect, adminOnly, createNotification);

// Logged-in user fetches own notifications
router.get("/", protect, getMyNotifications);

// Mark single notification as read
router.put("/:id/read", protect, markAsRead);

// Mark all as read
router.put("/read/all", protect, markAllAsRead);

router.post("/broadcast", protect, adminOnly, createBroadcastNotification);


export default router;

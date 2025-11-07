// src/controllers/loginlogController.js
import LoginLog from "../models/LoginLog.js";
import asyncHandler from "express-async-handler";

// 🔹 Get all login logs (Admin only)
export const getAllLoginLogs = asyncHandler(async (req, res) => {
  const logs = await LoginLog.find().populate("user", "name email role");
  res.json(logs);
});

// 🔹 Get my login logs (Any user)
export const getMyLoginLogs = asyncHandler(async (req, res) => {
  const logs = await LoginLog.find({ user: req.user._id }).sort({ timestamp: -1 });
  res.json(logs);
});

// 🔹 Get failed login attempts (Admin only)
export const getFailedLoginLogs = asyncHandler(async (req, res) => {
  const logs = await LoginLog.find({ status: "failed" }).populate("user", "email role");
  res.json(logs);
});

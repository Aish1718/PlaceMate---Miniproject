// src/routes/loginlogRoutes.js
import express from "express";
import { protect, adminOnly } from "../middleware/authMiddleware.js";
import {
  getAllLoginLogs,
  getMyLoginLogs,
  getFailedLoginLogs,
} from "../controllers/loginlogController.js";

const router = express.Router();

// Admin → all logs
router.get("/", protect, adminOnly, getAllLoginLogs);

// User → only their own logs
router.get("/my", protect, getMyLoginLogs);

// Admin → only failed logs
router.get("/failed", protect, adminOnly, getFailedLoginLogs);

export default router;

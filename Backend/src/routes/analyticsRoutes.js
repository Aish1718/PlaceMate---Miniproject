// src/routes/analyticsRoutes.js
import express from "express";
import { generateSnapshot, getSnapshots, getLatestSnapshot } from "../controllers/analyticsController.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

// Only admins can generate snapshots
router.post("/generate", protect, adminOnly, generateSnapshot);

// Admins can fetch all snapshots (for charts/trends)
router.get("/history", protect, adminOnly, getSnapshots);

// Admins can get the latest snapshot
router.get("/latest", protect, adminOnly, getLatestSnapshot);

export default router;

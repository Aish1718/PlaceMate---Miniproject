import express from "express";
import { protect, adminOnly } from "../middleware/authMiddleware.js";
import {
  createAdminPost,
  getAdminPosts,
  deleteAdminPost,
} from "../controllers/adminPostController.js";

const router = express.Router();

// Create post (Admin only)
router.post("/", protect, adminOnly, createAdminPost);

// Get all posts (everyone can view, no protect)
router.get("/", getAdminPosts);

// Delete a post (Admin only)
router.delete("/:id", protect, adminOnly, deleteAdminPost);

export default router;

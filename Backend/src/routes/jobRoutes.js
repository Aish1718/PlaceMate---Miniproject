import express from "express";
import { protect, adminOnly } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";
import { createJob, getAllJobs, applyJob } from "../controllers/jobController.js";

const router = express.Router();

// Recruiter/Admin can post jobs
router.post("/", protect, authorizeRoles("recruiter", "admin"), createJob);

// Anyone can view jobs
router.get("/", protect, getAllJobs);

// Student apply for a job
router.post("/:id/apply", protect, authorizeRoles("student"), applyJob);

export default router;

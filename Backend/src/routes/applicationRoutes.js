import express from "express";
import { protect, adminOnly } from "../middleware/authMiddleware.js";

import {
  applyForJob,
  getStudentApplications,
  getJobApplications,
  updateApplicationStatus,
} from "../controllers/applicationController.js";

const router = express.Router();

// Student applies for job
router.post("/apply", protect, applyForJob);

// Student views own applications
router.get("/my", protect, getStudentApplications);

// Recruiter/Admin views applications for a job
router.get("/job/:jobId", protect, adminOnly, getJobApplications);

// Recruiter/Admin updates application status
router.put("/:id/status", protect, adminOnly, updateApplicationStatus);

export default router;

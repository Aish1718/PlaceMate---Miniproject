

// src/routes/aiRoutes.js
import express from "express";
import multer from "multer";
//import { analyzeResume } from "../controllers/resumeAnalyzerController.js";
import { getJobPredictions } from "../controllers/recommendationController.js";
import { analyzeATSResume } from "../controllers/resumeAnalyzerController.js";
import { upload } from "../utils/multerConfig.js";


const router = express.Router();
//const upload = multer({ storage: multer.memoryStorage() });

//  ATS Resume Analyzer Route
router.post("/analyze-resume", upload.single("resume"), analyzeATSResume);

//  Job Recommendation Route
router.post("/recommend-jobs", getJobPredictions);

// ATS Resume Analysis Route
router.post("/analyze-resume", upload.single("resume"), analyzeATSResume);

// Use upload.single("resume") to handle single file upload
router.post("/analyze-resume", upload.single("resume"), analyzeATSResume);

export default router;

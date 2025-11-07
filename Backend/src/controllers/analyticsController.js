// src/controllers/analyticsController.js
import AnalyticsSnapshot from "../models/AnalyticsSnapshot.js";
import User, { Student, Recruiter } from "../models/User.js";
import Application from "../models/Application.js";
import Job from "../models/Job.js";

// @desc Generate a new analytics snapshot
// @route POST /api/analytics/generate
// @access Admin
export const generateSnapshot = async (req, res) => {
  try {
    const totalStudentUsers = await Student.countDocuments();
    const totalRecruiterUsers = await Recruiter.countDocuments();
    const totalStudents = totalStudentUsers; // alias for clarity

    const totalJobs = await Job.countDocuments();
    const totalApplications = await Application.countDocuments();

    // Selected students (placed)
    const selectedApplications = await Application.find({ status: "selected" }).populate("student");
    const placedStudents = new Set(selectedApplications.map(app => app.student?.toString())).size;
    const nonPlacedStudents = totalStudents - placedStudents;

    // CTC calculations (assuming Job schema has a `ctc` field)
    const jobs = await Job.find({}, "ctc");
    const ctcValues = jobs.map(j => j.ctc).filter(v => typeof v === "number");
    const avgCTC = ctcValues.length ? (ctcValues.reduce((a, b) => a + b, 0) / ctcValues.length) : 0;
    const highestCTC = ctcValues.length ? Math.max(...ctcValues) : 0;

    const snapshot = await AnalyticsSnapshot.create({
      totalStudents,
      totalJobs,
      totalApplications,
      selectedStudents: placedStudents,
      avgCTC,
      highestCTC,
      totalStudentUsers,
      totalRecruiterUsers,
      placedStudents,
      nonPlacedStudents,
    });

    res.status(201).json(snapshot);
  } catch (error) {
    res.status(500).json({ message: "Error generating snapshot", error: error.message });
  }
};

// @desc Get all snapshots (for history/trends)
// @route GET /api/analytics/history
// @access Admin
export const getSnapshots = async (req, res) => {
  try {
    const snapshots = await AnalyticsSnapshot.find().sort({ createdAt: -1 });
    res.json(snapshots);
  } catch (error) {
    res.status(500).json({ message: "Error fetching snapshots", error: error.message });
  }
};

// @desc Get the latest snapshot
// @route GET /api/analytics/latest
// @access Admin
export const getLatestSnapshot = async (req, res) => {
  try {
    const latest = await AnalyticsSnapshot.findOne().sort({ createdAt: -1 });
    res.json(latest);
  } catch (error) {
    res.status(500).json({ message: "Error fetching latest snapshot", error: error.message });
  }
};

import mongoose from "mongoose";

const analyticsSchema = new mongoose.Schema(
  {
    totalStudents: { type: Number, required: true },
    totalJobs: { type: Number, required: true },
    totalApplications: { type: Number, required: true },
    selectedStudents: { type: Number, required: true },
    avgCTC: { type: Number, default: 0 },
    highestCTC: { type: Number, default: 0 },
    totalStudentUsers: { type: Number, required: true },
    totalRecruiterUsers: { type: Number, required: true },
    placedStudents: { type: Number, required: true },
    nonPlacedStudents: { type: Number, required: true },

    snapshotDate: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

const AnalyticsSnapshot =
  mongoose.models.AnalyticsSnapshot ||
  mongoose.model("AnalyticsSnapshot", analyticsSchema);

export default AnalyticsSnapshot;

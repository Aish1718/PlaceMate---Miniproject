import mongoose from "mongoose";

const jobSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    location: { type: String, required: true },
    salary: { type: Number, required: true },

    // requirements
    requirements: [String], // e.g., ["Java", "React", "DSA"]

    // reference to company
    company: { type: mongoose.Schema.Types.ObjectId, ref: "Company", required: true },

    // recruiter who posted the job
    postedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },

    // students who applied
    applicants: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
  },
  { timestamps: true }
);

// const Job = mongoose.model("Job", jobSchema);
const Job = mongoose.models.Job || mongoose.model("Job", jobSchema);
export default Job;

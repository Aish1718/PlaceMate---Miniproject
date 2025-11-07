import Job from "../models/job.js";
import Company from "../models/company.js";

// Create Job (Recruiter/Admin)
export const createJob = async (req, res) => {
  try {
    const { title, description, location, salary, requirements, company } = req.body;
    const companyDoc = await Company.findById(company);
if (!companyDoc) {
  return res.status(404).json({ success: false, message: "Company not found" });
}

const job = await Job.create({
  title,
  description,
  location,
  salary,
  requirements,
  company,
  postedBy: req.user._id,
});


    res.status(201).json({ success: true, job });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get all jobs
export const getAllJobs = async (req, res) => {
  try {
    const jobs = await Job.find().populate("company", "name details").populate("postedBy", "name email");
    res.status(200).json({ success: true, jobs });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Apply for Job (Student)
export const applyJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ success: false, message: "Job not found" });

    // prevent duplicate apply
    if (job.applicants.includes(req.user._id)) {
      return res.status(400).json({ success: false, message: "Already applied" });
    }

    job.applicants.push(req.user._id);
    await job.save();

    res.status(200).json({ success: true, message: "Applied successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

import Application from "../models/application.js";
import Job from "../models/job.js";
import Notification from "../models/Notification.js";




export const applyForJob = async (req, res) => {
  try {
    const { jobId, resume } = req.body;

    //  Find the job and populate company details
    const job = await Job.findById(jobId).populate("company");
    if (!job) return res.status(404).json({ success: false, message: "Job not found" });

    //  Check if already applied
    const existing = await Application.findOne({ job: jobId, student: req.user._id });
    if (existing) {
      return res.status(400).json({ success: false, message: "Already applied" });
    }

    //  Create new application
    const application = await Application.create({
      job: jobId,
      student: req.user._id,
      resume,
    });

    //  Create notification for student
    await Notification.create({
      user: req.user._id,
      type: "job_applied",
      content: `You have successfully applied for ${job.title}.`,
      metadata: {
        jobId: job._id,
        jobTitle: job.title,
        company: job.company?.name || "Company",
      },
    });

    //  Notification for recruiter(s)
    if (job.company?.recruiter) {
      await Notification.create({
        user: job.company.recruiter,
        type: "application_status",
        content: `A new student applied for ${job.title}.`,
        metadata: {
          jobId: job._id,
          studentId: req.user._id,
        },
      });
    }

    //  Fetch the application again to include populated job + company details
    const populatedApplication = await Application.findById(application._id)
      .populate({
        path: "job",
        select: "title company",
        populate: {
          path: "company",
          select: "name"
        }
      })
      .select("_id job status");

    //  Send formatted response
    res.status(201).json({
      success: true,
      application: {
        _id: populatedApplication._id,
        job: {
          title: populatedApplication.job?.title || "Unknown",
          company: populatedApplication.job?.company?.name || "Unknown",
        },
        status: populatedApplication.status || "applied"
      }
    });
  } catch (error) {
    console.error("Error in applyForJob:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};






// Get all applications for a student
export const getStudentApplications = async (req, res) => {
  try {
    const applications = await Application.find({ student: req.user._id })
      .populate("job", "title company")
      .populate("student", "name email");

    res.status(200).json({ success: true, applications });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get applications for a job (Recruiter/Admin)
export const getJobApplications = async (req, res) => {
  try {
    const applications = await Application.find({ job: req.params.jobId })
      .populate("student", "name email usn")
      .populate("job", "title");

    res.status(200).json({ success: true, applications });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};


export const updateApplicationStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const application = await Application.findById(req.params.id)
      .populate("student job"); // populate to get details

    if (!application) {
      return res.status(404).json({ success: false, message: "Application not found" });
    }

    application.status = status;
    await application.save();

    //  Create notification for student
    let content = "";
    if (status === "shortlisted") {
      content = `You have been shortlisted for ${application.job.title}.`;
    } else if (status === "selected") {
      content = `Congratulations! You have been selected for ${application.job.title}.`;
    } else if (status === "rejected") {
      content = `We regret to inform you that your application for ${application.job.title} was not successful.`;
    }

    if (content) {
      await Notification.create({
        user: application.student._id,
        type: `job_${status}`, // job_shortlisted, job_selected, job_rejected
        content,
        metadata: {
          jobId: application.job._id,
          jobTitle: application.job.title,
          company: application.job.company || "Company",
        },
      });
    }

    res.status(200).json({ success: true, application });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

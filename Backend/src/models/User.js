


import mongoose from "mongoose";

const options = { discriminatorKey: "role", timestamps: true };

//  Base Schema (common fields for all users)
const BaseUserSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
  },
  options
);

// const User = mongoose.model("User", BaseUserSchema);
const User =
  mongoose.models.User || mongoose.model("User", BaseUserSchema);


//  Student Schema
const Student = User.discriminator(
  "student",
  new mongoose.Schema(
    {
      usn: { type: String },
      skills: [String],
      education: [{ degree: String, institution: String, year: String }],
      experience: [{ company: String, role: String, duration: String }],
      resumeUrl: { type: String },
      appliedJobs: [{ type: mongoose.Schema.Types.ObjectId, ref: "Job" }],
      notifications: [{ type: mongoose.Schema.Types.ObjectId, ref: "Notification" }],
    },
    options
  )
);

//  Recruiter Schema
const Recruiter = User.discriminator(
  "recruiter",
  new mongoose.Schema(
    {
      companyName: { type: String },
      companyDetails: { type: String },
      postedJobs: [{ type: mongoose.Schema.Types.ObjectId, ref: "Job" }],
      vacancy: { type: Number },
      remainingVacancy: { type: Number },
      selectedCandidates: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
      appliedResumes: [{ type: String }], // resume URLs
    },
    options
  )
);

//  Admin Schema
const Admin = User.discriminator(
  "admin",
  new mongoose.Schema(
    {
      studentsAppliedList: [{ type: mongoose.Schema.Types.ObjectId, ref: "Application" }],
      selectedList: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
      loggedInStudents: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
      posts: [
        { title: String, content: String, type: { type: String, enum: ["job", "event"] } },
      ],
      adminConvoWithManagement: [{ message: String, date: Date }],
    },
    options
  )
);

//  Management Schema
const Management = User.discriminator(
  "management",
  new mongoose.Schema(
    {
      studentListByBranch: [
        {
          branch: String,
          students: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
        },
      ],
      studentsAppliedListByCompany: [
        {
          company: { type: mongoose.Schema.Types.ObjectId, ref: "Company" },
          students: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
        },
      ],
      selectedCandidatesList: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
      loggedInStudentsMgmt: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
      companies: [
        {
          name: String,
          details: String,
          industryType: String,
        },
      ],
      departments: [
        {
          name: String,
          avgCTC: Number,
          offersCount: Number,
        },
      ],
      highestCTCStudents: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
      branchesWithMoreOffers: [String],
      avgCTCOfAllDepts: { type: Number },
      promotionPostings: [{ title: String, content: String, date: Date }],
    },
    options
  )
);

export default User;

export { Student, Recruiter, Admin, Management };

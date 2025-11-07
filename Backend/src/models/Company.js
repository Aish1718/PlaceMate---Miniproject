import mongoose from "mongoose";

const companySchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: { type: String },
    industry: { type: String },
    location: { type: String },
    website: { type: String },
    recruiters: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }], // Recruiter users
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" }, // Admin who added
  },
  { timestamps: true }
);

const Company = mongoose.models.Company || mongoose.model("Company", companySchema);
export default Company;

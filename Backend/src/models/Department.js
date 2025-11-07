// src/models/Department.js
import mongoose from "mongoose";

const departmentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Department name is required"],
      trim: true,
    },
    code: {
      type: String,
      required: [true, "Department code is required"],
      unique: true,
      uppercase: true,
      trim: true,
    },
  },
  { timestamps: true }
);

// const Department = mongoose.model("Department", departmentSchema);
const Department =
  mongoose.models.Department || mongoose.model("Department", departmentSchema);

export default Department;

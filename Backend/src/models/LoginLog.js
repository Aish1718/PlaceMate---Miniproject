import mongoose from "mongoose";

const loginLogSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",   // only stored when login success
    },
    email: { type: String }, // capture even if login fails
    role: { type: String, enum: ["student", "recruiter", "admin", "management", null] },
    status: { type: String, enum: ["success", "failed"], required: true },
    ip: { type: String },
    userAgent: { type: String },
  },
  { timestamps: true }
);

const LoginLog =
  mongoose.models.LoginLog || mongoose.model("LoginLog", loginLogSchema);

export default LoginLog;

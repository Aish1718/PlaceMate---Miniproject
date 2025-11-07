// src/models/Notification.js
import mongoose from "mongoose";

const notificationSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    type: {
      type: String,
      enum: [
         //  System / Admin
        "system",             // Admin broadcast, announcements, alerts
        "admin_message",      // Direct message/notice from admin

        //  Job-related
        "job_posted",         // Recruiter/admin posts a new job
        "job_updated",        // Job details updated
        "job_deleted",        // Job removed

        //  Applications
        "job_applied",        // Student applied for a job
        "job_shortlisted",    // Recruiter shortlisted the student
        "job_rejected",       // Recruiter rejected the application
        "job_selected",       // Student selected/hired (final placement)
        "application_status", // Generic status update (fallback)

        //  Messages
        "new_message",        // Student/Recruiter/Admin sent a message
        "message_read",       // Message has been read (optional)

        //  Other
        "reminder",           // Application deadline reminder
        "event",              // Any event notification (seminar, drive, etc.)
      ],
      required: true,
    },
    content: { type: String, required: true },
    metadata: { type: Object }, // extra info (jobId, recruiterId, etc.)
    read: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const Notification = mongoose.model("Notification", notificationSchema);

export default Notification;

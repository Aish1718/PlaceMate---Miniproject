import mongoose from "mongoose";

const adminPostSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    content: {
      type: String, // normal text
    },
    media: [
      {
        type: {
          type: String,
          enum: ["image", "video"],
          required: true,
        },
        url: {
          type: String, // cloudinary / s3 / local file URL
          required: true,
        },
      },
    ],
    postedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", // admin user
      required: true,
    },
    visibleTo: {
      type: String,
      enum: ["all", "students", "recruiters"],
      default: "all",
    },
  },
  { timestamps: true }
);

// const AdminPost = mongoose.model("AdminPost", adminPostSchema);
const AdminPost =
  mongoose.models.AdminPost || mongoose.model("AdminPost", adminPostSchema);

export default AdminPost;

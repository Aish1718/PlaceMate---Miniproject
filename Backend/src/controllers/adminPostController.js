import asyncHandler from "express-async-handler";
import AdminPost from "../models/AdminPost.js";

// @desc    Create new admin post (text + media)
// @route   POST /api/adminposts
// @access  Admin
export const createAdminPost = asyncHandler(async (req, res) => {
  const { title, content, visibleTo, media } = req.body;

  const post = await AdminPost.create({
    title,
    content,
    visibleTo,
    media, // array of { type: "image"/"video", url: "..." }
    postedBy: req.user._id,
  });

  res.status(201).json({ success: true, post });
});

// @desc    Get all posts
export const getAdminPosts = asyncHandler(async (req, res) => {
  const posts = await AdminPost.find()
    .populate("postedBy", "name email role")
    .sort({ createdAt: -1 });

  res.json({ success: true, posts });
});

// @desc    Delete post
export const deleteAdminPost = asyncHandler(async (req, res) => {
  const post = await AdminPost.findById(req.params.id);

  if (!post) {
    res.status(404);
    throw new Error("Post not found");
  }

  await post.deleteOne();
  res.json({ success: true, message: "Post removed" });
});

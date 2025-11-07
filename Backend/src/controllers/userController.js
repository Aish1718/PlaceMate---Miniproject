
import User from "../models/User.js";
import asyncHandler from "express-async-handler";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import generateToken from "../utils/generateToken.js";
import LoginLog from "../models/LoginLog.js";


// Register new user
export const registerUser = asyncHandler(async (req, res) => {
  const { name, email, password, role } = req.body;

  const userExists = await User.findOne({ email });
  if (userExists) {
    res.status(400);
    throw new Error("User already exists");
  }

  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, salt);

  const user = await User.create({
    name,
    email,
    password: hashedPassword,
    role,
  });

  if (user) {
    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: generateToken(user._id, user.role),
    });
  } else {
    res.status(400);
    throw new Error("Invalid user data");
  }
});




// Login user
export const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const ip = req.ip;
  const userAgent = req.get("User-Agent");

  // Rate limiting check → last 5 mins, max 5 failed attempts
  const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000);
  const recentFailedAttempts = await LoginLog.countDocuments({
    email,
    status: "failed",
    createdAt: { $gte: fiveMinutesAgo },
  });

  if (recentFailedAttempts >= 5) {
    return res.status(429).json({
      success: false,
      message: "Too many failed login attempts. Try again after 5 minutes.",
    });
  }

  const user = await User.findOne({ email });

  if (!user) {
    // Log failed attempt (user not found)
    await LoginLog.create({
      email,
      status: "failed",
      ip,
      userAgent,
    });


    return res.status(401).json({
      success: false,
      message: "Invalid email or password",
    });
  }

  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    // Log failed attempt (wrong password)
    await LoginLog.create({
      email,
      user: user._id,
      role: user.role,
      status: "failed",
      ip,
      userAgent,
    });


    return res.status(401).json({
      success: false,
      message: "Invalid email or password",
    });
  }

  //  Successful login
  const token = generateToken(user._id, user.role);

  await LoginLog.create({
    email,
    user: user._id,
    role: user.role,
    status: "success",
    ip,
    userAgent,
  });

  res.json({
    _id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    token,
  });
});


// Delete user (only admin)
export const deleteUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);

  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }

  await user.deleteOne();
  res.json({ message: "User removed successfully" });
});

// Get all users (admin only)
export const getAllUsers = asyncHandler(async (req, res) => {
  const users = await User.find().select("-password");
  res.json(users);
});

// Get user by ID (admin or self)
export const getUserById = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id).select("-password");
  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }
  res.json(user);
});

// Get logged-in user's profile
export const getMyProfile = asyncHandler(async (req, res) => {
  if (!req.user) {
    res.status(401);
    throw new Error("User not found");
  }

  res.json({
    _id: req.user._id,
    name: req.user.name,
    email: req.user.email,
    role: req.user.role,
    usn: req.user.usn,
    skills: req.user.skills,
    education: req.user.education,
  });
});


// Update logged-in user's profile
export const updateMyProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);

  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }

  // Update allowed fields
  user.name = req.body.name || user.name;
  user.email = req.body.email || user.email;
  user.usn = req.body.usn || user.usn;
  user.skills = req.body.skills || user.skills;
  user.education = req.body.education || user.education;

  if (req.body.password) {
    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(req.body.password, salt);
  }

  const updatedUser = await user.save();

  res.json({
    _id: updatedUser._id,
    name: updatedUser.name,
    email: updatedUser.email,
    role: updatedUser.role,
    usn: updatedUser.usn,
    skills: updatedUser.skills,
    education: updatedUser.education,
  });
});


// Create default admin (only runs once when server starts)
export const createAdmin = async () => {
  try {
    const adminExists = await User.findOne({ role: "admin" });

    if (adminExists) {
      console.log("Admin already exists:", adminExists.email);
      return;
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash("admin123", salt);

    const admin = await User.create({
      name: "Super Admin",
      email: "admin@placemate.com",
      password: hashedPassword,
      role: "admin",
    });

    console.log("Admin user created:", admin.email);
  } catch (error) {
    console.error("Error creating admin:", error.message);
  }
};


// Middleware: Allow only admin
export const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === "admin") {
    next();
  } else {
    res.status(403);
    throw new Error("Admin access only");
  }
};

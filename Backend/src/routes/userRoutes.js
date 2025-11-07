// // src/routes/userRoutes.js
// import express from "express";
// import {
//   registerUser,
//   loginUser,
//   getUsers,
//   getUserById,
//   updateUser,
//   deleteUser,
// } from "../controllers/userController.js";
// import { protect, adminOnly } from "../middleware/authMiddleware.js";

// const router = express.Router();

// // Public routes
// router.post("/register", registerUser);
// router.post("/login", loginUser);

// // Protected routes
// router.get("/", protect, adminOnly, getUsers);  // only admin can fetch all users
// router.get("/:id", protect, getUserById);       // any logged-in user can fetch own details
// router.put("/:id", protect, updateUser);
// router.delete("/:id", protect, adminOnly, deleteUser);

// export default router;


// src/routes/userRoutes.js
import express from "express";
import { registerUser, loginUser, deleteUser, getAllUsers, getUserById, getMyProfile, updateMyProfile  } from "../controllers/userController.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();

// Public routes
router.post("/register", registerUser);
router.post("/login", loginUser);

// Protected routes (any authenticated user)
// router.get("/me", protect, getMyProfile); // get own profile

router.get("/me", protect, getMyProfile);
router.put("/me", protect, updateMyProfile);

// Admin-only routes
router.get("/", protect, adminOnly, getAllUsers); // get all users
router.delete("/:id", protect, adminOnly, deleteUser); // delete a user

// Example of role-based access (using roleMiddleware)
router.get("/students-only", protect, authorizeRoles("student"), (req, res) => {
  res.json({ message: "Hello student!" });
});

export default router;

import express from "express";
import {
  createCompany,
  getCompanies,
  getCompanyById,
  updateCompany,
  deleteCompany,
} from "../controllers/companyController.js";
import { protect } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();

// Only admin can create/update/delete companies
router.post("/", protect, authorizeRoles("admin"), createCompany);
router.get("/", protect, getCompanies);
router.get("/:id", protect, getCompanyById);
router.put("/:id", protect, authorizeRoles("admin"), updateCompany);
router.delete("/:id", protect, authorizeRoles("admin"), deleteCompany);

export default router;

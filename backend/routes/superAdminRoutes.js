import express from "express";
import {
  getDashboardStats,
  getAdmins,
  createAdmin,
  deleteAdmin,
  deactivateAdmin,
  reactivateAdmin,
  getSettings,
  updateSettings,
} from "../controller/superAdminController.js";

const router = express.Router();

// Dashboard
router.get("/dashboard", getDashboardStats);

// Admin management
router.get("/admins", getAdmins);
router.post("/admins", createAdmin);
router.delete("/admins/:id", deleteAdmin);
router.put("/admins/:id/deactivate", deactivateAdmin);
router.put("/admins/:id/reactivate", reactivateAdmin);

// Settings
router.get("/settings", getSettings);
router.put("/settings", updateSettings);

export default router;

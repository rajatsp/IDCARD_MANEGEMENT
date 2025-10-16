// ✅ backend/routes/organizationRoutes.js
import express from "express";
import {
  getOrganizations,
  createOrganization,
  updateOrganization,
  deleteOrganization,
} from "../controller/organizationController.js";

const router = express.Router();

// 📊 Get all organizations
router.get("/", getOrganizations);

// ➕ Create new organization
router.post("/", createOrganization);

// ✏️ Update organization
router.put("/:id", updateOrganization);

// 🗑️ Delete organization
router.delete("/:id", deleteOrganization);

export default router;

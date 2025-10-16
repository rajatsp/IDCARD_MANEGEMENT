// ✅ backend/routes/reportRoutes.js
import express from "express";
import { getSystemStats, getOrganizationReports } from "../controller/reportController.js";

const router = express.Router();

router.get("/stats", getSystemStats);
router.get("/organizations", getOrganizationReports);

export default router;

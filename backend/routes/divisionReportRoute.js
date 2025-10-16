// ✅ backend/routes/divisionReportRoutes.js
import express from "express";
import Member from "../models/Member.js";
import { verifyToken } from "../middleware/authMiddleware.js";

const router = express.Router();

/**
 * ✅ Route: GET /api/divisionuser/reports
 * 📊 Purpose: Fetch all members of the logged-in user's division
 * and prepare report + statistics summary for Division User Reports page.
 */
router.get("/", verifyToken, async (req, res) => {
  try {
    // 🧩 Extract division name from token (JWT payload)
    const division = req.user?.division;

    if (!division) {
      return res
        .status(400)
        .json({ message: "Division not found in authentication token." });
    }

    // 🔍 Fetch all members belonging to this division
    const members = await Member.find({ division }).sort({ createdAt: -1 });

    // 📊 Compute stats
    const totalMembers = members.length;
    const submittedReports = members.filter(
      (m) => m.status === "Submitted" || m.status === "Pending"
    ).length;
    const approvedReports = members.filter(
      (m) => m.status === "Approved"
    ).length;

    // 🗂️ Format reports for frontend
    const reports = members.map((m) => ({
      reportName: `${m.name} (${m.division})`,
      date: new Date(m.createdAt).toLocaleDateString("en-IN"), // ✅ Format for India (dd/mm/yyyy)
      status: m.status,
    }));

    // ✅ Send structured response
    res.status(200).json({
      stats: { totalMembers, submittedReports, approvedReports },
      reports,
    });
  } catch (error) {
    console.error("❌ Error fetching division reports:", error);
    res
      .status(500)
      .json({ message: "Server error: Failed to load division reports." });
  }
});

export default router;

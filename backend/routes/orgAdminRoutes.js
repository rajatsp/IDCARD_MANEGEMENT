// ✅ backend/routes/organizationRoutes.js
import express from "express";
import {
  getDivisions,
  createDivision,
  updateDivision,
  deleteDivision,
  updateDivisionStatus,
  submitApprovedDivisions,
} from "../controller/orgAdminController.js";

import bcrypt from "bcryptjs";
import { verifyToken } from "../middleware/authMiddleware.js";
import Organization from "../models/Organization.js";
import Member from "../models/Member.js";
import Division from "../models/Division.js";
import User from "../models/User.js";

const router = express.Router();

// ================= Existing Routes =================
router.get("/divisions", getDivisions);
router.post("/divisions", createDivision);
router.put("/divisions/:id", updateDivision);
router.delete("/divisions/:id", deleteDivision);
router.put("/divisions/:id/status", updateDivisionStatus);
router.post("/submit-data", submitApprovedDivisions);

// ===================================================
// 🏢 ORGANIZATION SETTINGS ROUTES
// ===================================================

// ✅ Fetch organization info by email
router.get("/organization/:email", async (req, res) => {
  try {
    const org = await Organization.findOne({ email: req.params.email });
    if (!org)
      return res.status(404).json({ message: "Organization not found" });
    res.json(org);
  } catch (err) {
    console.error("Error fetching organization info:", err);
    res.status(500).json({ error: "Server error while fetching organization" });
  }
});

// ✅ Update organization details (name, address, etc.)
router.put("/update-org", async (req, res) => {
  try {
    const { email, name, address, phone } = req.body;

    if (!email)
      return res.status(400).json({ error: "Organization email is required" });

    const updatedOrg = await Organization.findOneAndUpdate(
      { email },
      { name, address, phone },
      { new: true }
    );

    if (!updatedOrg)
      return res.status(404).json({ message: "Organization not found" });

    res.json({
      message: "✅ Organization details updated successfully",
      organization: updatedOrg,
    });
  } catch (err) {
    console.error("Error updating organization:", err);
    res.status(500).json({ error: "Server error while updating organization" });
  }
});

// ===================================================
// 📊 ORG ADMIN DASHBOARD SUMMARY
// ===================================================
router.get("/dashboard-summary", async (req, res) => {
  try {
    const totalDivisions = await Division.countDocuments();
    const totalMembers = await Member.countDocuments();
    const pendingCount = await Member.countDocuments({ status: "Pending" });
    const approvedCount = await Member.countDocuments({ status: "Approved" });

    const recentMembers = await Member.find()
      .sort({ updatedAt: -1 })
      .limit(5)
      .select("division name employeeId status updatedAt");

    const recentActivity = recentMembers.map((m) => ({
      id: m._id,
      division: m.division || "Unknown Division",
      action: `Updated member: ${m.name} (ID: ${m.employeeId})`,
      status: m.status,
    }));

    res.json({
      summary: {
        divisions: totalDivisions,
        members: totalMembers,
        pendingSubmissions: pendingCount,
        approvedSubmissions: approvedCount,
      },
      recentActivity,
    });
  } catch (err) {
    console.error("Error fetching dashboard summary:", err);
    res.status(500).json({ error: "Server error while fetching dashboard data" });
  }
});

// ===================================================
// 🔒 ORG ADMIN — CHANGE PASSWORD (NEW)
// ===================================================
router.put("/change-password", verifyToken, async (req, res) => {
  try {
    const { oldPassword, newPassword } = req.body;
    const userId = req.user.id;

    if (!oldPassword || !newPassword) {
      return res.status(400).json({ message: "Both old and new passwords are required." });
    }

    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: "User not found." });

    const isMatch = await bcrypt.compare(oldPassword, user.password);
    if (!isMatch)
      return res.status(400).json({ message: "Incorrect current password." });

    const salt = await bcrypt.genSalt(10);
    const hashed = await bcrypt.hash(newPassword, salt);
    user.password = hashed;
    await user.save();

    res.json({ message: "✅ Password updated successfully!" });
  } catch (err) {
    console.error("Password change error:", err);
    res.status(500).json({ message: "Server error while updating password." });
  }
});

export default router;

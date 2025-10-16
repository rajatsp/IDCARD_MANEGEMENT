// ✅ backend/routes/orgAdminRoutes.js
import express from "express";
import bcrypt from "bcryptjs";
import { verifyToken } from "../middleware/authMiddleware.js";
import User from "../models/User.js";
import Member from "../models/Member.js";
import Organization from "../models/Organization.js";

const router = express.Router();

/* ============================================================
   🧩 ORGANIZATION ADMIN — DASHBOARD STATS
============================================================ */
router.get("/dashboard", verifyToken, async (req, res) => {
  try {
    const orgAdminId = req.user.id;

    const organization = await Organization.findOne({ orgAdmin: orgAdminId });
    if (!organization) {
      return res.status(404).json({ message: "Organization not found" });
    }

    const totalDivisions = await User.countDocuments({
      role: "Division User",
      organizationId: organization._id,
    });

    const totalMembers = await Member.countDocuments({
      organizationId: organization._id,
    });

    const pendingApprovals = await Member.countDocuments({
      organizationId: organization._id,
      status: "Pending",
    });

    const approvedMembers = await Member.countDocuments({
      organizationId: organization._id,
      status: "Approved",
    });

    res.json({
      stats: {
        organizationName: organization.name,
        totalDivisions,
        totalMembers,
        pendingApprovals,
        approvedMembers,
      },
    });
  } catch (error) {
    console.error("❌ OrgAdmin dashboard error:", error);
    res.status(500).json({ message: "Failed to fetch dashboard data" });
  }
});

/* ============================================================
   🧩 CREATE DIVISION USER
============================================================ */
router.post("/create-division-user", verifyToken, async (req, res) => {
  try {
    const { email, password, division } = req.body;
    const orgAdminId = req.user.id;

    const organization = await Organization.findOne({ orgAdmin: orgAdminId });
    if (!organization)
      return res.status(404).json({ message: "Organization not found" });

    const existingUser = await User.findOne({ email });
    if (existingUser)
      return res.status(400).json({ message: "User already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const newDivisionUser = new User({
      email,
      password: hashedPassword,
      role: "Division User",
      division,
      organizationId: organization._id,
    });

    await newDivisionUser.save();
    res.json({ message: "✅ Division User created successfully" });
  } catch (error) {
    console.error("Create Division User Error:", error);
    res.status(500).json({ message: "Failed to create Division User" });
  }
});

/* ============================================================
   🧩 GET ALL DIVISION USERS UNDER ORGANIZATION
============================================================ */
router.get("/division-users", verifyToken, async (req, res) => {
  try {
    const orgAdminId = req.user.id;

    const organization = await Organization.findOne({ orgAdmin: orgAdminId });
    if (!organization)
      return res.status(404).json({ message: "Organization not found" });

    const divisionUsers = await User.find({
      organizationId: organization._id,
      role: "Division User",
    }).select("-password");

    res.json(divisionUsers);
  } catch (error) {
    console.error("Get Division Users Error:", error);
    res.status(500).json({ message: "Failed to load division users" });
  }
});

/* ============================================================
   🧩 APPROVE OR REJECT MEMBER DATA
============================================================ */
router.put("/update-member-status/:id", verifyToken, async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const member = await Member.findById(id);
    if (!member) return res.status(404).json({ message: "Member not found" });

    member.status = status;
    await member.save();

    res.json({ message: `✅ Member marked as ${status}` });
  } catch (error) {
    console.error("Update Member Status Error:", error);
    res.status(500).json({ message: "Failed to update member status" });
  }
});

/* ============================================================
   🧩 SUBMIT CONSOLIDATED DATA TO SUPER ADMIN
============================================================ */
router.post("/submit-to-superadmin", verifyToken, async (req, res) => {
  try {
    const orgAdminId = req.user.id;
    const organization = await Organization.findOne({ orgAdmin: orgAdminId });

    if (!organization)
      return res.status(404).json({ message: "Organization not found" });

    await Member.updateMany(
      { organizationId: organization._id, status: "Approved" },
      { $set: { status: "Submitted" } }
    );

    res.json({ message: "📤 Data submitted to Super Admin successfully!" });
  } catch (error) {
    console.error("Submit Data Error:", error);
    res.status(500).json({ message: "Failed to submit data" });
  }
});

/* ============================================================
   🧩 ORG ADMIN PROFILE SETTINGS
============================================================ */
router.put("/update-profile", verifyToken, async (req, res) => {
  try {
    const { name, notifyUpdates } = req.body;
    const userId = req.user.id;

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { name, notifyUpdates },
      { new: true }
    );

    res.json({ message: "✅ Profile updated successfully", user: updatedUser });
  } catch (error) {
    console.error("Profile Update Error:", error);
    res.status(500).json({ message: "Failed to update profile" });
  }
});

/* ============================================================
   🧩 CHANGE PASSWORD
============================================================ */
router.put("/change-password", verifyToken, async (req, res) => {
  try {
    const { oldPassword, newPassword } = req.body;
    const user = await User.findById(req.user.id);

    if (!user) return res.status(404).json({ message: "User not found" });

    const isMatch = await bcrypt.compare(oldPassword, user.password);
    if (!isMatch)
      return res.status(400).json({ message: "Incorrect current password" });

    const hashedPassword = await bcrypt.hash(newPassword, 10);
    user.password = hashedPassword;
    await user.save();

    res.json({ message: "✅ Password updated successfully!" });
  } catch (error) {
    console.error("Password Update Error:", error);
    res.status(500).json({ message: "Failed to update password" });
  }
});

export default router;

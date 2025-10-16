import express from "express";
import multer from "multer";
import path from "path";
import bcrypt from "bcryptjs";
import Member from "../models/Member.js";
import User from "../models/User.js";
import { verifyToken } from "../middleware/authMiddleware.js";

const router = express.Router();

// ✅ Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueName + path.extname(file.originalname));
  },
});
const upload = multer({ storage });

/* ============================================================
   📊 Dashboard summary (All Divisions)
   GET /api/divisionuser/dashboard
============================================================ */
router.get("/dashboard", verifyToken, async (req, res) => {
  try {
    const totalMembers = await Member.countDocuments();
    const pendingSubmissions = await Member.countDocuments({ status: "Pending" });
    const approvedMembers = await Member.countDocuments({ status: "Approved" });

    res.json({ totalMembers, pendingSubmissions, approvedMembers });
  } catch (error) {
    console.error("❌ Error fetching Division Dashboard:", error);
    res.status(500).json({ message: "Failed to load dashboard data." });
  }
});

/* ============================================================
   ➕ Add new member (Division User)
   POST /api/divisionuser/members
============================================================ */
router.post("/members", verifyToken, upload.single("photo"), async (req, res) => {
  try {
    const { name, employeeId, address, division } = req.body;
    const userDivision = division?.trim() || req.user?.division || "Unknown Division";
    const photo = req.file ? req.file.filename : null;

    if (!name || !employeeId) {
      return res.status(400).json({ error: "Name and Employee ID are required." });
    }

    const existing = await Member.findOne({ employeeId });
    if (existing) {
      return res.status(400).json({
        error: `Employee ID "${employeeId}" already exists. Please use a unique ID.`,
      });
    }

    const newMember = await Member.create({
      name,
      employeeId,
      address,
      division: userDivision,
      photo,
      status: "Pending",
    });

    res.status(201).json({ message: "✅ Member added successfully.", member: newMember });
  } catch (err) {
    console.error("🔥 Add member error:", err);
    res.status(500).json({ error: "❌ Failed to save member due to server error." });
  }
});

/* ============================================================
   📥 Fetch all members
   GET /api/divisionuser/members
============================================================ */
router.get("/members", verifyToken, async (req, res) => {
  try {
    const members = await Member.find().sort({ createdAt: -1 });
    res.json(members);
  } catch (err) {
    console.error("❌ Error fetching members:", err);
    res.status(500).json({ error: "Failed to fetch members" });
  }
});

/* ============================================================
   📤 Submit pending members (Division → Org Admin)
   POST /api/divisionuser/submit
============================================================ */
router.post("/submit", verifyToken, async (req, res) => {
  try {
    const division = req.user?.division || "Unknown Division";
    const result = await Member.updateMany(
      { division, status: "Pending" },
      { $set: { status: "Submitted" } }
    );

    res.json({ message: `📤 ${result.modifiedCount} members submitted successfully.` });
  } catch (err) {
    console.error("❌ Error submitting members:", err);
    res.status(500).json({ error: "Failed to submit members" });
  }
});

/* ============================================================
   ⚙️ Update Profile (Division User)
   PUT /api/divisionuser/settings
============================================================ */
router.put("/settings", verifyToken, async (req, res) => {
  try {
    const { name, notifyUpdates } = req.body;
    const userId = req.user?.id;

    if (!userId) return res.status(401).json({ error: "Unauthorized user" });

    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ error: "User not found" });

    user.name = name || user.name;
    user.notifyUpdates = notifyUpdates ?? user.notifyUpdates;
    await user.save();

    res.json({ message: "✅ Profile updated successfully!" });
  } catch (error) {
    console.error("❌ Error updating division user profile:", error);
    res.status(500).json({ error: "Failed to update profile" });
  }
});

/* ============================================================
   🔒 Change Password (Division User)
   PUT /api/divisionuser/change-password
============================================================ */
router.put("/change-password", verifyToken, async (req, res) => {
  try {
    const { oldPassword, newPassword } = req.body;
    const userId = req.user?.id;

    if (!userId) return res.status(401).json({ error: "Unauthorized user" });

    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ error: "User not found" });

    const isMatch = await bcrypt.compare(oldPassword, user.password);
    if (!isMatch) return res.status(400).json({ error: "Incorrect current password" });

    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(newPassword, salt);
    await user.save();

    res.json({ message: "✅ Password updated successfully!" });
  } catch (error) {
    console.error("❌ Error changing division user password:", error);
    res.status(500).json({ error: "Failed to update password" });
  }
});

export default router;

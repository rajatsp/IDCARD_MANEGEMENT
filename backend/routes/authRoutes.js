// backend/routes/authRoutes.js
import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import User from "../models/User.js";

dotenv.config();
const router = express.Router();

const JWT_SECRET = process.env.JWT_SECRET || "your_secret_key_here";

// ===============================
// 🔐 LOGIN EXISTING USER
// ===============================
router.post("/login", async (req, res) => {
  try {
    const { email, password, role } = req.body;

    if (!email || !password || !role) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const normalizedRole = role.trim();

    const user = await User.findOne({
      email: normalizedEmail,
      role: normalizedRole,
    });

    if (!user) {
      return res.status(404).json({
        error: "User not found",
        details: { email: normalizedEmail, role: normalizedRole },
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ error: "Invalid credentials" });
    }

    const token = jwt.sign(
      { id: user._id, role: user.role, division: user.division || null },
      JWT_SECRET,
      { expiresIn: "20d" }
    );

    res.status(200).json({
      message: "✅ Login successful",
      token,
      role: user.role,
      user: {
        id: user._id,
        email: user.email,
        role: user.role,
        division: user.division || null,
      },
    });
  } catch (err) {
    console.error("🔥 Login error:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// ===================================================
// 🔒 CHANGE PASSWORD (used in OrgAdmin Settings)
// ===================================================
router.put("/change-password", async (req, res) => {
  try {
    const { email, oldPassword, newPassword } = req.body;

    if (!email || !oldPassword || !newPassword) {
      return res.status(400).json({ error: "All fields are required" });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    const isMatch = await bcrypt.compare(oldPassword, user.password);
    if (!isMatch) {
      return res.status(400).json({ error: "Incorrect old password" });
    }

    user.password = await bcrypt.hash(newPassword, 10);
    await user.save();

    res.json({ message: "✅ Password changed successfully!" });
  } catch (err) {
    console.error("Error changing password:", err);
    res.status(500).json({ error: "Server error while changing password" });
  }
});

export default router;

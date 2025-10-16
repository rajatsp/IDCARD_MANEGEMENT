import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import Organization from "../models/Organization.js";
import IDCard from "../models/IdCard.js";

const router = express.Router();

// 🔐 JWT generator
const generateToken = (id, role) => {
  return jwt.sign({ id, role }, process.env.JWT_SECRET, { expiresIn: "7d" });
};

// 🧩 Admin Login API
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ error: "User not found" });

    if (user.role !== "Admin")
      return res.status(403).json({ error: "Access denied. Not an Admin." });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(401).json({ error: "Invalid email or password" });

    const token = generateToken(user._id, user.role);

    res.status(200).json({
      message: "✅ Admin login successful",
      token,
      role: user.role,
      user: {
        id: user._id,
        email: user.email,
        name: user.name || "Admin User",
      },
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// 🧾 Dashboard Stats
router.get("/dashboard-stats", async (req, res) => {
  try {
    const organizations = await Organization.countDocuments();
    const totalUsers = await User.countDocuments({
      role: { $ne: "Super Admin" },
    });
    const idCardsGenerated = await IDCard.countDocuments({
      status: "Generated",
    });

    const monthlyData = [10, 20, 40, 60, 75, 90]; // placeholder demo data
    res.json({ organizations, totalUsers, idCardsGenerated, monthlyData });
  } catch (err) {
    console.error("Dashboard stats error:", err);
    res.status(500).json({ error: "Failed to fetch stats" });
  }
});

// 🧮 Admin Reports (✅ FIXED VERSION)
router.get("/reports", async (req, res) => {
  try {
    const organizations = await Organization.find({});
    if (!organizations.length)
      return res.json([{ orgName: "No organizations found", totalUsers: 0, idCardsGenerated: 0, status: "N/A" }]);

    // 🧮 Generate dynamic report data
    const reports = await Promise.all(
      organizations.map(async (org) => {
        // 🧩 Adjust field names according to your models
        const totalUsers = await User.countDocuments({
          organization: org._id, // ✅ correct field if your user model uses 'organization'
        });

        const idCardsGenerated = await IDCard.countDocuments({
          organization: org._id, // ✅ ensure this field exists in your IDCard model
          status: "Generated",
        });

        return {
          orgName: org.name || "Unnamed Organization",
          totalUsers,
          idCardsGenerated,
          status: org.status || (org.isActive ? "Active" : "Inactive"),
        };
      })
    );

    res.status(200).json(reports);
  } catch (err) {
    console.error("Error fetching reports:", err);
    res.status(500).json({ error: "Failed to load reports" });
  }
});

// 🧑‍💼 Update Admin Profile
router.put("/update-profile/:id", async (req, res) => {
  try {
    const { id } = req.params;
    if (!id || id === "null") {
      return res.status(400).json({ error: "Invalid or missing Admin ID" });
    }

    const { name, notifyUpdates } = req.body;
    const user = await User.findById(id);

    if (!user) return res.status(404).json({ error: "Admin not found" });
    if (user.role !== "Admin")
      return res.status(403).json({ error: "Only Admin can update profile" });

    user.name = name || user.name;
    user.notifyUpdates = notifyUpdates ?? user.notifyUpdates;

    await user.save();
    res.json({ message: "✅ Profile updated successfully!" });
  } catch (err) {
    console.error("Profile update error:", err);
    res.status(500).json({ error: "Failed to update profile" });
  }
});

// 🔒 Change Password
router.put("/change-password/:id", async (req, res) => {
  try {
    const { id } = req.params;
    if (!id || id === "null") {
      return res.status(400).json({ error: "Invalid or missing Admin ID" });
    }

    const { oldPassword, newPassword } = req.body;

    const user = await User.findById(id);
    if (!user) return res.status(404).json({ error: "Admin not found" });

    const isMatch = await bcrypt.compare(oldPassword, user.password);
    if (!isMatch)
      return res.status(400).json({ error: "Incorrect current password" });

    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(newPassword, salt);
    await user.save();

    res.json({ message: "✅ Password updated successfully!" });
  } catch (err) {
    console.error("Password change error:", err);
    res.status(500).json({ error: "Failed to update password" });
  }
});

export default router;

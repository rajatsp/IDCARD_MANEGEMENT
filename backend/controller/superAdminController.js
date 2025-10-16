import User from "../models/User.js";
import Organization from "../models/Organization.js";
import Member from "../models/Member.js";
import Settings from "../models/Settings.js";
import bcrypt from "bcryptjs";

/* ===============================
   🧭 Dashboard Stats
================================ */
export const getDashboardStats = async (req, res) => {
  try {
    const totalOrganizations = await Organization.countDocuments();
    const totalAdmins = await User.countDocuments({ role: "Admin" });
    const totalMembers = await Member.countDocuments();
    const pendingIdCards = await Member.countDocuments({ status: "Pending" });
    const reportsGenerated = 34;

    res.status(200).json({
      totalOrganizations,
      totalAdmins,
      totalMembers,
      pendingIdCards,
      reportsGenerated,
    });
  } catch (error) {
    console.error("Error fetching dashboard stats:", error);
    res.status(500).json({ message: "Failed to fetch dashboard stats" });
  }
};

/* ===============================
   👥 Manage Admins
================================ */
export const getAdmins = async (req, res) => {
  try {
    const admins = await User.find({ role: "Admin" }).select("-password");
    res.status(200).json(admins);
  } catch {
    res.status(500).json({ message: "Failed to fetch admins" });
  }
};

export const createAdmin = async (req, res) => {
  try {
    const { email, password } = req.body;

    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: "Email already exists." });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newAdmin = new User({
      email,
      password: hashedPassword,
      role: "Admin",
      status: "Inactive",
    });

    await newAdmin.save();
    res.status(201).json({ message: "Admin created successfully", newAdmin });
  } catch (error) {
    console.error("Error creating admin:", error);
    res.status(500).json({ message: "Failed to create admin" });
  }
};

export const deleteAdmin = async (req, res) => {
  try {
    const { id } = req.params;
    await User.findByIdAndDelete(id);
    res.status(200).json({ message: "Admin deleted successfully" });
  } catch {
    res.status(500).json({ message: "Failed to delete admin" });
  }
};

export const deactivateAdmin = async (req, res) => {
  try {
    const { id } = req.params;
    const admin = await User.findById(id);
    if (!admin) return res.status(404).json({ message: "Admin not found" });

    admin.status = "Inactive";
    await admin.save();

    res.status(200).json({ message: "Admin deactivated", admin });
  } catch {
    res.status(500).json({ message: "Failed to deactivate admin" });
  }
};

export const reactivateAdmin = async (req, res) => {
  try {
    const { id } = req.params;
    const admin = await User.findById(id);
    if (!admin) return res.status(404).json({ message: "Admin not found" });

    admin.status = "Active";
    await admin.save();

    res.status(200).json({ message: "Admin reactivated", admin });
  } catch {
    res.status(500).json({ message: "Failed to reactivate admin" });
  }
};

/* ===============================
   ⚙️ Platform Settings
================================ */
export const getSettings = async (req, res) => {
  try {
    let settings = await Settings.findOne();
    if (!settings) {
      settings = await Settings.create({});
    }
    res.status(200).json(settings);
  } catch (error) {
    console.error("Error fetching settings:", error);
    res.status(500).json({ message: "Failed to fetch settings" });
  }
};

export const updateSettings = async (req, res) => {
  try {
    const { systemName, contactEmail, maintenanceMode } = req.body;
    let settings = await Settings.findOne();

    if (!settings) {
      settings = new Settings({ systemName, contactEmail, maintenanceMode });
    } else {
      settings.systemName = systemName;
      settings.contactEmail = contactEmail;
      settings.maintenanceMode = maintenanceMode;
    }

    await settings.save();
    res.status(200).json({ message: "Settings updated successfully", settings });
  } catch (error) {
    console.error("Error updating settings:", error);
    res.status(500).json({ message: "Failed to update settings" });
  }
};

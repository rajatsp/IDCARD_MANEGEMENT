// ✅ backend/controller/userController.js
import UserDivision from "../models/UserDivision.js";
import bcrypt from "bcryptjs";

export const getDivisionUsers = async (req, res) => {
  try {
    const users = await UserDivision.find().sort({ createdAt: -1 });
    res.status(200).json(users);
  } catch (error) {
    console.error("Error fetching division users:", error);
    res.status(500).json({ message: "Failed to fetch users" });
  }
};

export const createDivisionUser = async (req, res) => {
  try {
    const { name, email, division, password } = req.body;

    if (!name || !email || !division || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const existing = await UserDivision.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: "User already exists with this email" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new UserDivision({
      name,
      email,
      division,
      password: hashedPassword,
      status: "Active",
    });

    await newUser.save();
    res.status(201).json(newUser);
  } catch (error) {
    console.error("Error creating division user:", error);
    res.status(500).json({ message: "Failed to create division user" });
  }
};

export const updateDivisionUser = async (req, res) => {
  try {
    const { id } = req.params;
    await UserDivision.findByIdAndUpdate(id, req.body);
    res.status(200).json({ message: "User updated successfully" });
  } catch (error) {
    console.error("Error updating user:", error);
    res.status(500).json({ message: "Failed to update user" });
  }
};

export const updateDivisionUserStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    await UserDivision.findByIdAndUpdate(id, { status });
    res.status(200).json({ message: "Status updated successfully" });
  } catch (error) {
    console.error("Error updating status:", error);
    res.status(500).json({ message: "Failed to update status" });
  }
};

export const deleteDivisionUser = async (req, res) => {
  try {
    const { id } = req.params;
    await UserDivision.findByIdAndDelete(id);
    res.status(200).json({ message: "User deleted successfully" });
  } catch (error) {
    console.error("Error deleting user:", error);
    res.status(500).json({ message: "Failed to delete user" });
  }
};

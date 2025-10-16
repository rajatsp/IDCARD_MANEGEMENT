import Division from "../models/Division.js";
import bcrypt from "bcryptjs";
import Submission from "../models/Submission.js"; // ✅ added

// ✅ Get all divisions
export const getDivisions = async (req, res) => {
  try {
    const divisions = await Division.find().sort({ createdAt: -1 });
    res.json(divisions);
  } catch (err) {
    console.error("Error fetching divisions:", err);
    res.status(500).json({ message: "Failed to fetch divisions" });
  }
};

// ✅ Create a new division
export const createDivision = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const existing = await Division.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: "Division already exists with this email" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newDivision = new Division({
      name,
      email,
      password: hashedPassword,
      status: "Active",
    });

    await newDivision.save();
    res.status(201).json(newDivision);
  } catch (err) {
    console.error("Error creating division:", err);
    res.status(500).json({ message: "Failed to create division" });
  }
};

// ✅ Update division info
export const updateDivision = async (req, res) => {
  try {
    const { id } = req.params;
    await Division.findByIdAndUpdate(id, req.body);
    res.json({ message: "Division updated successfully" });
  } catch (err) {
    console.error("Error updating division:", err);
    res.status(500).json({ message: "Failed to update division" });
  }
};

// ✅ Delete division
export const deleteDivision = async (req, res) => {
  try {
    const { id } = req.params;
    await Division.findByIdAndDelete(id);
    res.json({ message: "Division deleted successfully" });
  } catch (err) {
    console.error("Error deleting division:", err);
    res.status(500).json({ message: "Failed to delete division" });
  }
};

// ✅ Update division status (Active / Inactive)
export const updateDivisionStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    await Division.findByIdAndUpdate(id, { status });
    res.json({ message: "Division status updated successfully" });
  } catch (err) {
    console.error("Error updating division status:", err);
    res.status(500).json({ message: "Failed to update status" });
  }
};

// ✅ Submit approved divisions to Super Admin
export const submitApprovedDivisions = async (req, res) => {
  try {
    const approvedDivisions = req.body;

    if (!approvedDivisions || approvedDivisions.length === 0) {
      return res.status(400).json({ message: "No approved divisions to submit." });
    }

    // Save submitted data to MongoDB
    const submission = new Submission({
      submittedBy: "orgadmin@12.com", // static for now, can use token later
      divisions: approvedDivisions,
    });

    await submission.save();

    res.status(200).json({
      message: `✅ Submitted ${approvedDivisions.length} division(s) successfully.`,
      submission,
    });
  } catch (error) {
    console.error("❌ Submission error:", error);
    res.status(500).json({ message: "Failed to submit approved divisions." });
  }
};

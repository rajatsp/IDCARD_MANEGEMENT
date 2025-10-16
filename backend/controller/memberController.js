// ✅ backend/controller/memberController.js
import Member from "../models/Member.js";

// 📦 Get all members (for a specific division if provided)
export const getMembers = async (req, res) => {
  try {
    const { division } = req.query;
    const filter = division ? { division } : {};
    const members = await Member.find(filter).sort({ createdAt: -1 });
    res.json(members);
  } catch (error) {
    console.error("Error fetching members:", error);
    res.status(500).json({ message: "Failed to fetch members" });
  }
};

// ➕ Add new member
export const addMember = async (req, res) => {
  try {
    const { name, employeeId, address, photo } = req.body;
    const division = req.user?.division || "Unknown Division"; // from token

    const newMember = new Member({
      name,
      employeeId,
      address,
      photo,
      division,
      status: "Pending",
    });

    await newMember.save();
    res.status(201).json({ message: "Member added successfully", newMember });
  } catch (error) {
    console.error("Error adding member:", error);
    res.status(500).json({ message: "Failed to add member" });
  }
};

// ✏️ Update existing member
export const updateMember = async (req, res) => {
  try {
    const { id } = req.params;
    await Member.findByIdAndUpdate(id, req.body);
    res.json({ message: "Member updated successfully" });
  } catch (error) {
    console.error("Error updating member:", error);
    res.status(500).json({ message: "Failed to update member" });
  }
};

// 🗑️ Delete member
export const deleteMember = async (req, res) => {
  try {
    const { id } = req.params;
    await Member.findByIdAndDelete(id);
    res.json({ message: "Member deleted successfully" });
  } catch (error) {
    console.error("Error deleting member:", error);
    res.status(500).json({ message: "Failed to delete member" });
  }
};

// 📤 Submit pending members (division → org admin)
export const submitMembers = async (req, res) => {
  try {
    const division = req.user?.division || "Unknown Division";

    const result = await Member.updateMany(
      { division, status: "Pending" },
      { $set: { status: "Submitted" } }
    );

    res.json({
      message: `📤 ${result.modifiedCount} members submitted to Organization Admin.`,
    });
  } catch (error) {
    console.error("Error submitting members:", error);
    res.status(500).json({ message: "Failed to submit members" });
  }
};

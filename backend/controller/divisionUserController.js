import Member from "../models/Member.js";
import User from "../models/User.js";

// 📊 Dashboard summary
export const getDivisionDashboard = async (req, res) => {
  try {
    const division = req.user.division;

    const totalMembers = await Member.countDocuments({ division });
    const pendingSubmissions = await Member.countDocuments({ division, status: "Pending" });
    const approvedMembers = await Member.countDocuments({ division, status: "Approved" });

    res.json({ totalMembers, pendingSubmissions, approvedMembers });
  } catch (error) {
    console.error("Error fetching dashboard:", error);
    res.status(500).json({ message: "Server error while fetching dashboard" });
  }
};

// 👥 Get all members of this division
export const getMembers = async (req, res) => {
  try {
    const division = req.user.division;
    const members = await Member.find({ division }).sort({ createdAt: -1 });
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
    const division = req.user.division;

    if (!name || !employeeId || !address) {
      return res.status(400).json({ message: "All required fields must be filled" });
    }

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
    const member = await Member.findById(id);

    if (!member) return res.status(404).json({ message: "Member not found" });
    if (member.status === "Approved")
      return res.status(400).json({ message: "Approved members cannot be edited" });

    await Member.findByIdAndUpdate(id, req.body, { new: true });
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
    const member = await Member.findById(id);

    if (!member) return res.status(404).json({ message: "Member not found" });
    if (member.status === "Approved")
      return res.status(400).json({ message: "Approved members cannot be deleted" });

    await Member.findByIdAndDelete(id);
    res.json({ message: "Member deleted successfully" });
  } catch (error) {
    console.error("Error deleting member:", error);
    res.status(500).json({ message: "Failed to delete member" });
  }
};

// 📤 Submit all pending members
export const submitDivisionData = async (req, res) => {
  try {
    const division = req.user.division;
    const result = await Member.updateMany(
      { division, status: "Pending" },
      { $set: { status: "Submitted" } }
    );

    res.json({
      message: "All pending members submitted successfully",
      submittedCount: result.modifiedCount,
    });
  } catch (error) {
    console.error("Error submitting data:", error);
    res.status(500).json({ message: "Submission failed" });
  }
};

// ⚙️ Update division user profile
export const updateDivisionUserProfile = async (req, res) => {
  try {
    const updatedUser = await User.findByIdAndUpdate(req.user.id, req.body, { new: true });
    res.json({ message: "Profile updated successfully", user: updatedUser });
  } catch (error) {
    console.error("Error updating profile:", error);
    res.status(500).json({ message: "Failed to update profile" });
  }
};

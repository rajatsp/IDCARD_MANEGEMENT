import express from "express";
import Member from "../models/Member.js";
import { verifyToken } from "../middleware/authMiddleware.js";

const router = express.Router();

/**
 * ➕ Add new member (Division User)
 */
router.post("/", verifyToken, async (req, res) => {
  try {
    const { name, employeeId, photo, address } = req.body;
    const division = req.user?.division || "Unknown Division";

    if (!name || !employeeId) {
      return res.status(400).json({ error: "Name and Employee ID are required" });
    }

    const existing = await Member.findOne({ employeeId });
    if (existing) {
      return res.status(400).json({ error: `Employee ID "${employeeId}" already exists.` });
    }

    const member = await Member.create({
      name,
      employeeId,
      photo,
      address,
      division,
      status: "Pending",
    });

    res.status(201).json({ message: "Member added successfully (Pending Approval)", member });
  } catch (err) {
    console.error("Add member error:", err);
    res.status(500).json({ error: "Failed to add member" });
  }
});

/**
 * 📥 Get all members (for Org Admin)
 */
router.get("/all", verifyToken, async (req, res) => {
  try {
    const members = await Member.find().sort({ createdAt: -1 });
    res.json(members);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch members" });
  }
});

/**
 * 📥 Get members for a specific division (Division User)
 */
router.get("/division", verifyToken, async (req, res) => {
  try {
    const division = req.user?.division || "Unknown Division";
    const members = await Member.find({ division }).sort({ createdAt: -1 });
    res.json(members);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch division members" });
  }
});

/**
 * ✅ Approve member (Org Admin)
 */
router.put("/:id/approve", verifyToken, async (req, res) => {
  try {
    const member = await Member.findByIdAndUpdate(
      req.params.id,
      { status: "Approved", approvedAt: new Date() },
      { new: true }
    );
    if (!member) return res.status(404).json({ error: "Member not found" });
    res.json({ message: "Member approved successfully", member });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to approve member" });
  }
});

/**
 * ❌ Reject member (Org Admin)
 */
router.put("/:id/reject", verifyToken, async (req, res) => {
  try {
    const member = await Member.findByIdAndUpdate(
      req.params.id,
      { status: "Rejected", rejectedAt: new Date() },
      { new: true }
    );
    if (!member) return res.status(404).json({ error: "Member not found" });
    res.json({ message: "Member rejected successfully", member });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to reject member" });
  }
});

/**
 * 🗑️ Delete member
 */
router.delete("/:id", verifyToken, async (req, res) => {
  try {
    const deleted = await Member.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Member not found" });
    res.json({ message: "Member deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to delete member" });
  }
});

export default router;

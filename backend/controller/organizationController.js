// ✅ backend/controller/organizationController.js
import Organization from "../models/Organization.js";

/* ===============================
   📊 GET All Organizations
================================ */
export const getOrganizations = async (req, res) => {
  try {
    const organizations = await Organization.find().sort({ createdAt: -1 });
    res.status(200).json(organizations);
  } catch (error) {
    console.error("Error fetching organizations:", error);
    res.status(500).json({ message: "Failed to fetch organizations" });
  }
};

/* ===============================
   ➕ CREATE New Organization
================================ */
export const createOrganization = async (req, res) => {
  try {
    const { name, email, address } = req.body;

    if (!name || !email || !address) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const existingOrg = await Organization.findOne({ email: email.toLowerCase() });
    if (existingOrg) {
      return res.status(400).json({ message: "Organization already exists with this email" });
    }

    const newOrg = new Organization({ name, email: email.toLowerCase(), address });
    await newOrg.save();

    res.status(201).json({ message: "Organization created successfully", newOrg });
  } catch (error) {
    console.error("Error creating organization:", error);
    res.status(500).json({ message: "Failed to create organization" });
  }
};

/* ===============================
   ✏️ UPDATE Organization
================================ */
export const updateOrganization = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, address } = req.body;

    const updatedOrg = await Organization.findByIdAndUpdate(
      id,
      { name, email: email.toLowerCase(), address },
      { new: true, runValidators: true }
    );

    if (!updatedOrg) {
      return res.status(404).json({ message: "Organization not found" });
    }

    res.status(200).json({ message: "Organization updated successfully", updatedOrg });
  } catch (error) {
    console.error("Error updating organization:", error);
    res.status(500).json({ message: "Failed to update organization" });
  }
};

/* ===============================
   🗑️ DELETE Organization
================================ */
export const deleteOrganization = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedOrg = await Organization.findByIdAndDelete(id);

    if (!deletedOrg) {
      return res.status(404).json({ message: "Organization not found" });
    }

    res.status(200).json({ message: "Organization deleted successfully" });
  } catch (error) {
    console.error("Error deleting organization:", error);
    res.status(500).json({ message: "Failed to delete organization" });
  }
};

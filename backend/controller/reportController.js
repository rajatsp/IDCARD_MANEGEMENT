// ✅ backend/controller/reportController.js
import Organization from "../models/Organization.js";
import User from "../models/User.js";
import Member from "../models/Member.js"; // assuming you already have a Member model

// 📊 Get overall system statistics
export const getSystemStats = async (req, res) => {
  try {
    const totalOrganizations = await Organization.countDocuments();
    const totalAdmins = await User.countDocuments({ role: "Admin" });
    const totalMembers = await Member.countDocuments();
    const pendingRequests = await Member.countDocuments({ status: "Pending" });

    res.json({
      totalOrganizations,
      totalAdmins,
      totalMembers,
      pendingRequests,
    });
  } catch (error) {
    console.error("Error fetching system stats:", error);
    res.status(500).json({ message: "Failed to fetch system stats" });
  }
};

// 📄 Get organization-wise report
export const getOrganizationReports = async (req, res) => {
  try {
    const organizations = await Organization.find();

    const reportData = await Promise.all(
      organizations.map(async (org) => {
        const totalMembers = await Member.countDocuments({ organizationId: org._id });
        const approved = await Member.countDocuments({
          organizationId: org._id,
          status: "Approved",
        });
        const pending = await Member.countDocuments({
          organizationId: org._id,
          status: "Pending",
        });

        const divisions = Math.ceil(totalMembers / 30) || 1; // Example logic

        return {
          orgName: org.orgName,
          totalMembers,
          divisions,
          approved,
          pending,
        };
      })
    );

    res.json(reportData);
  } catch (error) {
    console.error("Error fetching organization reports:", error);
    res.status(500).json({ message: "Failed to fetch organization reports" });
  }
};

import Division from "../models/Division.js";
import Member from "../models/Member.js";

export const getOrgAdminReports = async (req, res) => {
  try {
    const divisions = await Division.find();

    const reportData = await Promise.all(
      divisions.map(async (div) => {
        const totalMembers = await Member.countDocuments({ division: div.name });
        const approved = await Member.countDocuments({ division: div.name, status: "Approved" });
        const pending = await Member.countDocuments({ division: div.name, status: "Pending" });

        const status =
          approved === totalMembers
            ? "Approved"
            : pending > 0
            ? "Pending"
            : "In Progress";

        return {
          id: div._id,
          division: div.name,
          members: totalMembers,
          status,
        };
      })
    );

    res.status(200).json(reportData);
  } catch (error) {
    console.error("Error fetching OrgAdmin reports:", error);
    res.status(500).json({ message: "Failed to fetch organization reports" });
  }
};

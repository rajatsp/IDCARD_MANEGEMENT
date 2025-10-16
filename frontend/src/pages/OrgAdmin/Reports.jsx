import React, { useState, useEffect } from "react";
import axios from "axios";
import { FileBarChart2, Download } from "lucide-react";

export default function OrgAdminReports() {
  const [reportData, setReportData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchReports = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/members/all", {
          headers: { Authorization: `Bearer ${token}` },
        });

        // 🧠 Group members by division
        const grouped = res.data.reduce((acc, member) => {
          const division = member.division || "Unknown Division";
          if (!acc[division]) acc[division] = [];
          acc[division].push(member);
          return acc;
        }, {});

        // 🧩 Prepare summary data
        const formatted = Object.keys(grouped).map((division, i) => {
          const total = grouped[division].length;
          const pending = grouped[division].filter(
            (m) => m.status === "Pending"
          ).length;
          const approved = grouped[division].filter(
            (m) => m.status === "Approved"
          ).length;
          const rejected = grouped[division].filter(
            (m) => m.status === "Rejected"
          ).length;

          let status = "Pending";
          if (approved > 0 && pending === 0 && rejected === 0) status = "Approved";
          else if (rejected > 0 && approved === 0) status = "Rejected";

          return {
            id: i + 1,
            division,
            members: total,
            status,
          };
        });

        setReportData(formatted);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching report data:", err);
        setError("❌ Failed to fetch reports from the server.");
        setLoading(false);
      }
    };

    fetchReports();
  }, [token]);

  const handleExportCSV = () => {
    if (reportData.length === 0) {
      alert("No data to export.");
      return;
    }

    const csvContent =
      "Division,Total Members,Status\n" +
      reportData.map((r) => `${r.division},${r.members},${r.status}`).join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "Organization_Report.csv";
    link.click();
  };

  if (loading)
    return (
      <p className="text-center text-gray-600 mt-6 animate-pulse">
        ⏳ Loading reports...
      </p>
    );

  if (error)
    return (
      <p className="text-center text-red-600 mt-6 font-semibold">{error}</p>
    );

  return (
    <div className="p-6 bg-gray-100 min-h-screen space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-blue-700 flex items-center gap-2">
          <FileBarChart2 size={24} />
          Organization Reports
        </h1>
        <p className="text-gray-600 mt-1">
          Summary of all divisions, members, and submission statuses.
        </p>
      </div>

      {/* Report Table */}
      <div className="bg-white shadow-md rounded-xl p-6 border border-gray-200">
        <h2 className="text-lg font-semibold mb-4 text-gray-800">
          📋 Division-Wise Summary
        </h2>

        {reportData.length === 0 ? (
          <p className="text-center text-gray-500 py-6">No reports found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border border-gray-200 text-sm md:text-base">
              <thead className="bg-blue-600 text-white">
                <tr>
                  <th className="px-4 py-2 border text-left">#</th>
                  <th className="px-4 py-2 border text-left">Division</th>
                  <th className="px-4 py-2 border text-center">
                    Total Members
                  </th>
                  <th className="px-4 py-2 border text-center">Status</th>
                </tr>
              </thead>
              <tbody>
                {reportData.map((report, index) => (
                  <tr
                    key={report.id}
                    className="hover:bg-gray-50 transition border-b"
                  >
                    <td className="px-4 py-2 border text-center">
                      {index + 1}
                    </td>
                    <td className="px-4 py-2 border">{report.division}</td>
                    <td className="px-4 py-2 border text-center">
                      {report.members}
                    </td>
                    <td
                      className={`px-4 py-2 border text-center font-semibold ${
                        report.status === "Approved"
                          ? "text-green-600"
                          : report.status === "Pending"
                          ? "text-yellow-600"
                          : "text-red-600"
                      }`}
                    >
                      {report.status}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="flex justify-end mt-5">
          <button
            onClick={handleExportCSV}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
          >
            <Download size={18} />
            Export to CSV
          </button>
        </div>
      </div>
    </div>
  );
}

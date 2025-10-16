import React, { useState, useEffect } from "react";
import axios from "axios";
import { FileDown } from "lucide-react";

export default function AdminReports() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ✅ Fetch Reports (with JWT Authorization)
  useEffect(() => {
    const fetchReports = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get("http://localhost:5000/api/admin/reports", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setReports(res.data);
      } catch (err) {
        console.error("❌ Error fetching reports:", err);
        setError("Failed to load organization reports. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchReports();
  }, []);

  // ✅ Download CSV
  const handleDownloadReport = () => {
    if (reports.length === 0) {
      alert("No reports available to download!");
      return;
    }

    const csvContent = [
      ["Organization", "Total Users", "ID Cards Generated", "Status"],
      ...reports.map((r) => [
        r.orgName || "N/A",
        r.totalUsers ?? 0,
        r.idCardsGenerated ?? 0,
        r.status || "Unknown",
      ]),
    ]
      .map((row) => row.join(","))
      .join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "admin_reports.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // ✅ Loading UI
  if (loading)
    return (
      <div className="p-6 text-gray-600 text-center">
        <span className="animate-pulse">Loading organization reports...</span>
      </div>
    );

  // ✅ Error Handling
  if (error)
    return (
      <div className="p-6 text-center text-red-600 font-semibold">{error}</div>
    );

  return (
    <div className="p-6 min-h-screen bg-gray-50">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Admin Reports</h1>
          <p className="text-gray-600 mt-1">
            View summarized organization and ID card generation data.
          </p>
        </div>

        <button
          onClick={handleDownloadReport}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition"
        >
          <FileDown className="w-4 h-4" />
          Download CSV
        </button>
      </div>

      {/* Table Section */}
      <div className="bg-white shadow-md rounded-lg p-4 overflow-x-auto">
        <table className="min-w-full border border-gray-200 rounded text-sm md:text-base">
          <thead className="bg-blue-50">
            <tr>
              <th className="py-2 px-4 text-left text-gray-700 font-semibold border-b">
                Organization Name
              </th>
              <th className="py-2 px-4 text-left text-gray-700 font-semibold border-b">
                Total Users
              </th>
              <th className="py-2 px-4 text-left text-gray-700 font-semibold border-b">
                ID Cards Generated
              </th>
              <th className="py-2 px-4 text-left text-gray-700 font-semibold border-b">
                Status
              </th>
            </tr>
          </thead>

          <tbody>
            {reports.length === 0 ? (
              <tr>
                <td
                  colSpan="4"
                  className="text-center text-gray-500 py-4 italic"
                >
                  No reports found.
                </td>
              </tr>
            ) : (
              reports.map((report, idx) => (
                <tr
                  key={idx}
                  className="hover:bg-gray-100 transition duration-150"
                >
                  <td className="py-2 px-4 border-b">
                    {report.orgName || "N/A"}
                  </td>
                  <td className="py-2 px-4 border-b">
                    {report.totalUsers ?? 0}
                  </td>
                  <td className="py-2 px-4 border-b">
                    {report.idCardsGenerated ?? 0}
                  </td>
                  <td
                    className={`py-2 px-4 border-b font-medium ${
                      report.status === "Active"
                        ? "text-green-600"
                        : "text-yellow-600"
                    }`}
                  >
                    {report.status || "Unknown"}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

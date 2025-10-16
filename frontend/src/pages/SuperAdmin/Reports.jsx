// ✅ src/pages/SuperAdmin/Reports.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";

const SuperAdminReports = () => {
  const [stats, setStats] = useState({
    totalOrganizations: 0,
    totalAdmins: 0,
    totalMembers: 0,
    pendingRequests: 0,
  });

  const [organizations, setOrganizations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [exporting, setExporting] = useState(false);

  // 🧠 Load dashboard + organizations data
  useEffect(() => {
    const fetchReportData = async () => {
      try {
        const [statsRes, orgRes] = await Promise.all([
          axios.get("http://localhost:5000/api/superadmin/dashboard"),
          axios.get("http://localhost:5000/api/organizations"),
        ]);

        setStats({
          totalOrganizations: statsRes.data.totalOrganizations,
          totalAdmins: statsRes.data.totalAdmins,
          totalMembers: statsRes.data.totalMembers,
          pendingRequests: statsRes.data.pendingIdCards,
        });

        setOrganizations(orgRes.data || []);
      } catch (error) {
        console.error("Error fetching reports:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchReportData();
  }, []);

  // 💾 Export CSV (future feature)
  const handleExportCSV = () => {
    setExporting(true);
    try {
      const csvRows = [];
      const headers = [
        "Organization Name",
        "Total Members",
        "Divisions",
        "Approved",
        "Pending",
        "Completion (%)",
      ];
      csvRows.push(headers.join(","));

      organizations.forEach((org) => {
        const row = [
          org.name,
          org.totalMembers || 0,
          org.divisions || 0,
          org.approved || 0,
          org.pending || 0,
          org.completion || "0%",
        ];
        csvRows.push(row.join(","));
      });

      const csvData = csvRows.join("\n");
      const blob = new Blob([csvData], { type: "text/csv" });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "superadmin_report.csv";
      link.click();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Error exporting CSV:", error);
    } finally {
      setExporting(false);
    }
  };

  if (loading) {
    return (
      <div className="p-6 text-gray-600">
        ⏳ Loading reports...
      </div>
    );
  }

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-bold mb-2 text-blue-700">
        Super Admin Reports
      </h1>
      <p className="text-gray-600 mb-6">
        This section provides a detailed overview of all organizations, their members, and ID card progress.
      </p>

      {/* Top Stats Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-lg shadow p-4 text-center border-t-4 border-blue-500">
          <h3 className="text-gray-700 font-semibold">Total Organizations</h3>
          <p className="text-2xl font-bold text-blue-600">{stats.totalOrganizations}</p>
        </div>
        <div className="bg-white rounded-lg shadow p-4 text-center border-t-4 border-purple-500">
          <h3 className="text-gray-700 font-semibold">Total Members</h3>
          <p className="text-2xl font-bold text-purple-600">{stats.totalMembers}</p>
        </div>
        <div className="bg-white rounded-lg shadow p-4 text-center border-t-4 border-green-500">
          <h3 className="text-gray-700 font-semibold">Total Admins</h3>
          <p className="text-2xl font-bold text-green-600">{stats.totalAdmins}</p>
        </div>
        <div className="bg-white rounded-lg shadow p-4 text-center border-t-4 border-red-500">
          <h3 className="text-gray-700 font-semibold">Pending Requests</h3>
          <p className="text-2xl font-bold text-red-600">{stats.pendingRequests}</p>
        </div>
      </div>

      {/* Organization Activity Table */}
      <div className="bg-white shadow-md rounded-lg p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold text-gray-800">
            Organization Activity Report
          </h2>
          <button
            onClick={handleExportCSV}
            disabled={exporting}
            className={`px-4 py-2 rounded text-white ${
              exporting ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            {exporting ? "Exporting..." : "Export Report (CSV)"}
          </button>
        </div>

        <table className="min-w-full border border-gray-200 rounded-lg overflow-hidden">
          <thead className="bg-gray-100 text-gray-700">
            <tr>
              <th className="p-3 text-left border">Organization Name</th>
              <th className="p-3 text-left border">Total Members</th>
              <th className="p-3 text-left border">Divisions</th>
              <th className="p-3 text-left border text-green-600">Approved</th>
              <th className="p-3 text-left border text-yellow-600">Pending</th>
              <th className="p-3 text-left border">Completion (%)</th>
            </tr>
          </thead>
          <tbody>
            {organizations.length > 0 ? (
              organizations.map((org) => (
                <tr
                  key={org._id}
                  className="border-b hover:bg-gray-50 transition"
                >
                  <td className="p-3 border">{org.name}</td>
                  <td className="p-3 border">{org.totalMembers || 0}</td>
                  <td className="p-3 border">{org.divisions || 0}</td>
                  <td className="p-3 border text-green-600">{org.approved || 0}</td>
                  <td className="p-3 border text-yellow-600">{org.pending || 0}</td>
                  <td className="p-3 border">{org.completion || "0%"}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="p-4 text-center text-gray-500">
                  No report data available.
                </td>
              </tr>
            )}
          </tbody>
        </table>

        <p className="text-sm text-gray-500 mt-3">
          📊 Use this dashboard to monitor all registered organizations and their ID card generation activity.
          <br />
          📥 Export report feature allows CSV download (future: PDF via jsPDF/ExcelJS).
        </p>
      </div>
    </div>
  );
};

export default SuperAdminReports;

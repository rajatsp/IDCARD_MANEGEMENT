import React, { useState, useEffect } from "react";
import axios from "axios";
import { FileText, CheckCircle2, Clock, Download } from "lucide-react";

export default function DivisionUserReports() {
  const [reports, setReports] = useState([]);
  const [stats, setStats] = useState({
    totalMembers: 0,
    submittedReports: 0,
    approvedReports: 0,
  });
  const [error, setError] = useState("");

  // ✅ Fetch reports data from backend
  useEffect(() => {
    const fetchReports = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          setError("User not authenticated. Please log in again.");
          return;
        }

        const res = await axios.get(
          "http://localhost:5000/api/divisionuser/reports",
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        setReports(res.data.reports || []);
        setStats(res.data.stats || {});
      } catch (err) {
        console.error("❌ Error fetching reports:", err);
        setError("Failed to load reports. Please check backend connection.");
      }
    };

    fetchReports();
  }, []);

  // ✅ CSV Download Handler
  const handleDownload = () => {
    if (reports.length === 0) {
      alert("⚠️ No reports to export.");
      return;
    }

    const csv = [
      ["Report Name", "Date", "Status"],
      ...reports.map((r) => [r.reportName, r.date, r.status]),
    ]
      .map((row) => row.join(","))
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "Division_Reports.csv";
    link.click();
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-blue-700 flex items-center gap-2">
          <FileText size={22} />
          Division Reports 📊
        </h1>
        <p className="text-gray-600 mt-1">
          View and track reports for your division’s member submissions and
          approvals.
        </p>
      </div>

      {error && (
        <div className="text-red-600 font-semibold bg-red-100 p-3 rounded-lg border border-red-300">
          ⚠️ {error}
        </div>
      )}

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-blue-600 text-white p-5 rounded-xl shadow-md">
          <h2 className="text-lg font-semibold">Total Members</h2>
          <p className="text-3xl font-bold mt-2">{stats.totalMembers}</p>
          <p className="text-sm opacity-80">Active in this division</p>
        </div>

        <div className="bg-yellow-500 text-white p-5 rounded-xl shadow-md">
          <h2 className="text-lg font-semibold">Reports Submitted</h2>
          <p className="text-3xl font-bold mt-2">{stats.submittedReports}</p>
          <p className="text-sm opacity-80">Awaiting approval or processing</p>
        </div>

        <div className="bg-green-600 text-white p-5 rounded-xl shadow-md">
          <h2 className="text-lg font-semibold">Approved Reports</h2>
          <p className="text-3xl font-bold mt-2">{stats.approvedReports}</p>
          <p className="text-sm opacity-80">Approved by Organization Admin</p>
        </div>
      </div>

      {/* Reports Table */}
      <div className="bg-white shadow-md rounded-xl p-6 mt-4">
        <div className="flex justify-between items-center mb-3">
          <h2 className="text-lg font-semibold text-gray-800">
            🗂️ Recent Submission Reports
          </h2>
          {reports.length > 0 && (
            <button
              onClick={handleDownload}
              className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
            >
              <Download size={18} />
              Export CSV
            </button>
          )}
        </div>

        {reports.length === 0 ? (
          <p className="text-gray-500 text-center">No reports found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border border-gray-300 rounded-md">
              <thead className="bg-gray-100 text-gray-700">
                <tr>
                  <th className="px-4 py-2 border">#</th>
                  <th className="px-4 py-2 border text-left">Report Name</th>
                  <th className="px-4 py-2 border text-left">Date</th>
                  <th className="px-4 py-2 border text-center">Status</th>
                  <th className="px-4 py-2 border text-center">Action</th>
                </tr>
              </thead>
              <tbody>
                {reports.map((r, i) => (
                  <tr
                    key={i}
                    className="hover:bg-gray-50 transition text-sm md:text-base"
                  >
                    <td className="px-4 py-2 border text-center">{i + 1}</td>
                    <td className="px-4 py-2 border">{r.reportName}</td>
                    <td className="px-4 py-2 border">{r.date}</td>
                    <td className="px-4 py-2 border text-center">
                      <span
                        className={`flex items-center justify-center gap-1 px-2 py-1 rounded text-sm font-medium w-fit mx-auto ${
                          r.status === "Approved"
                            ? "bg-green-100 text-green-700"
                            : r.status === "Pending"
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-blue-100 text-blue-700"
                        }`}
                      >
                        {r.status === "Approved" ? (
                          <CheckCircle2 size={14} />
                        ) : (
                          <Clock size={14} />
                        )}
                        {r.status}
                      </span>
                    </td>
                    <td className="px-4 py-2 border text-center">
                      {r.status === "Approved" ? (
                        <button
                          onClick={handleDownload}
                          className="flex items-center gap-1 text-blue-600 hover:underline mx-auto"
                        >
                          <Download size={16} />
                          Download
                        </button>
                      ) : (
                        <span className="text-gray-400">View</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

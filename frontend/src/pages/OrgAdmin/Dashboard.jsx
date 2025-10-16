import React, { useEffect, useState } from "react";
import axios from "axios";
import { Building2, Users, Clock, CheckCircle2, Activity } from "lucide-react";

const OrgAdminDashboard = () => {
  const [summary, setSummary] = useState({
    divisions: 0,
    members: 0,
    pendingSubmissions: 0,
    approvedSubmissions: 0,
  });

  const [recentActivity, setRecentActivity] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        // Optionally include token if you later secure this route
        const token = localStorage.getItem("token");

        const res = await axios.get("http://localhost:5000/api/orgadmin/dashboard-summary", {
          headers: {
            Authorization: token ? `Bearer ${token}` : "",
          },
        });

        setSummary(res.data.summary || {});
        setRecentActivity(res.data.recentActivity || []);
      } catch (err) {
        console.error("Error fetching dashboard summary:", err);
        setError("⚠️ Failed to load dashboard data. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading)
    return (
      <div className="flex justify-center items-center min-h-screen text-gray-600 text-lg">
        ⏳ Loading dashboard data...
      </div>
    );

  if (error)
    return (
      <div className="flex justify-center items-center min-h-screen text-red-600 text-lg font-semibold">
        {error}
      </div>
    );

  return (
    <div className="p-6 bg-gray-100 min-h-screen space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-blue-700 flex items-center gap-2">
          <Building2 size={22} />
          Organization Admin Dashboard
        </h1>
        <p className="text-gray-600 mt-1">
          Welcome! Here you can view organization-wide statistics and division activities.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-blue-600 text-white p-5 rounded-2xl shadow-md">
          <h2 className="text-lg font-semibold">Total Divisions</h2>
          <p className="text-3xl font-bold mt-2">{summary.divisions}</p>
          <p className="text-sm opacity-80">Departments under this organization</p>
        </div>

        <div className="bg-green-600 text-white p-5 rounded-2xl shadow-md">
          <h2 className="text-lg font-semibold">Total Members</h2>
          <p className="text-3xl font-bold mt-2">{summary.members}</p>
          <p className="text-sm opacity-80">Employees or Students</p>
        </div>

        <div className="bg-yellow-500 text-white p-5 rounded-2xl shadow-md">
          <h2 className="text-lg font-semibold">Pending Submissions</h2>
          <p className="text-3xl font-bold mt-2">{summary.pendingSubmissions}</p>
          <p className="text-sm opacity-80">Awaiting approval</p>
        </div>

        <div className="bg-emerald-500 text-white p-5 rounded-2xl shadow-md">
          <h2 className="text-lg font-semibold">Approved Records</h2>
          <p className="text-3xl font-bold mt-2">{summary.approvedSubmissions}</p>
          <p className="text-sm opacity-80">Ready for ID generation</p>
        </div>
      </div>

      {/* Recent Activity Section */}
      <div className="bg-white p-6 rounded-2xl shadow-md">
        <h2 className="text-xl font-semibold text-gray-800 flex items-center gap-2 mb-4">
          <Activity size={20} />
          Recent Division Activities
        </h2>

        {recentActivity.length === 0 ? (
          <p className="text-gray-500 text-center">No recent activity found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border border-gray-200 rounded-lg text-sm md:text-base">
              <thead className="bg-gray-100 text-gray-700">
                <tr>
                  <th className="border px-4 py-2">#</th>
                  <th className="border px-4 py-2 text-left">Division</th>
                  <th className="border px-4 py-2 text-left">Action</th>
                  <th className="border px-4 py-2 text-center">Status</th>
                </tr>
              </thead>
              <tbody>
                {recentActivity.map((a, index) => (
                  <tr key={a.id || index} className="hover:bg-gray-50 transition">
                    <td className="border px-4 py-2 text-center">{index + 1}</td>
                    <td className="border px-4 py-2">{a.division}</td>
                    <td className="border px-4 py-2">{a.action}</td>
                    <td className="border px-4 py-2 text-center">
                      <span
                        className={`inline-flex items-center gap-1 px-3 py-1 rounded text-sm font-medium ${
                          a.status === "Approved"
                            ? "bg-green-100 text-green-700"
                            : a.status === "Pending"
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {a.status === "Approved" ? (
                          <CheckCircle2 size={14} />
                        ) : (
                          <Clock size={14} />
                        )}
                        {a.status}
                      </span>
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
};

export default OrgAdminDashboard;

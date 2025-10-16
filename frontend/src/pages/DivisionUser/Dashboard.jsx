// ✅ src/pages/DivisionUser/Dashboard.jsx
import React, { useState, useEffect } from "react";
import axios from "axios";
import { Users, ClipboardList, CheckCircle, Activity } from "lucide-react";

export default function DivisionUserDashboard() {
  const [stats, setStats] = useState({
    totalMembers: 0,
    pendingSubmissions: 0,
    approvedMembers: 0,
  });
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          setError("User not authenticated. Please log in again.");
          setLoading(false);
          return;
        }

        const res = await axios.get(
          "http://localhost:5000/api/divisionuser/dashboard",
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        const { totalMembers, pendingSubmissions, approvedMembers } = res.data;

        setStats({
          totalMembers: totalMembers || 0,
          pendingSubmissions: pendingSubmissions || 0,
          approvedMembers: approvedMembers || 0,
        });

        // Example mock activity list
        setActivities([
          { action: "🧾 Synced member data", time: "Just now" },
          { action: "📤 Submitted records to Org Admin", time: "10 min ago" },
          { action: "✅ Approval received for 2 members", time: "1 hr ago" },
        ]);
      } catch (err) {
        console.error("Dashboard fetch error:", err);
        setError(
          err.response?.data?.message ||
            "Failed to load dashboard data. Please try again later."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  if (loading) {
    return (
      <div className="p-6 text-gray-600">
        ⏳ Loading your dashboard data...
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6 text-red-600 font-medium">
        ⚠️ {error}
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold text-gray-800">
        Division Dashboard 🚀
      </h1>
      <p className="text-gray-600">
        Welcome! Here's a quick overview of your division’s activity and progress.
      </p>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Total Members */}
        <div className="bg-blue-600 text-white p-5 rounded-xl shadow-lg flex flex-col items-start">
          <div className="flex items-center gap-2 mb-2">
            <Users size={20} />
            <h2 className="text-lg font-semibold">Total Members</h2>
          </div>
          <p className="text-3xl font-bold">{stats.totalMembers}</p>
          <p className="text-sm opacity-80 mt-1">
            Active members in your division
          </p>
        </div>

        {/* Pending Submissions */}
        <div className="bg-yellow-500 text-white p-5 rounded-xl shadow-lg flex flex-col items-start">
          <div className="flex items-center gap-2 mb-2">
            <ClipboardList size={20} />
            <h2 className="text-lg font-semibold">Pending Submissions</h2>
          </div>
          <p className="text-3xl font-bold">{stats.pendingSubmissions}</p>
          <p className="text-sm opacity-80 mt-1">
            Awaiting approval from Org Admin
          </p>
        </div>

        {/* Approved Members */}
        <div className="bg-green-500 text-white p-5 rounded-xl shadow-lg flex flex-col items-start">
          <div className="flex items-center gap-2 mb-2">
            <CheckCircle size={20} />
            <h2 className="text-lg font-semibold">Approved Members</h2>
          </div>
          <p className="text-3xl font-bold">{stats.approvedMembers}</p>
          <p className="text-sm opacity-80 mt-1">
            Approved by Organization Admin
          </p>
        </div>
      </div>

      {/* Activity Feed */}
      <div className="bg-white p-5 rounded-xl shadow-md mt-6">
        <div className="flex items-center gap-2 mb-4">
          <Activity className="text-blue-600" />
          <h2 className="text-xl font-semibold text-gray-800">
            Recent Activity
          </h2>
        </div>

        {activities.length > 0 ? (
          <ul className="space-y-3 text-gray-700">
            {activities.map((a, idx) => (
              <li
                key={idx}
                className="border-b pb-2 flex justify-between text-sm sm:text-base"
              >
                <span>{a.action}</span>
                <span className="text-gray-400 text-xs">{a.time}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-500 text-sm italic">
            No recent activity.
          </p>
        )}
      </div>

      {/* Division Summary */}
      <div className="bg-gray-50 p-5 rounded-xl border border-gray-200 shadow-sm mt-6">
        <h2 className="text-lg font-semibold mb-3 text-gray-800">
          📋 Division Summary
        </h2>
        <p className="text-gray-600 text-sm leading-relaxed">
          Your division currently has{" "}
          <strong>{stats.totalMembers}</strong> members, out of which{" "}
          <strong>{stats.approvedMembers}</strong> have been approved.{" "}
          <strong>{stats.pendingSubmissions}</strong> submissions are awaiting review by
          your Organization Admin.
        </p>
      </div>
    </div>
  );
}

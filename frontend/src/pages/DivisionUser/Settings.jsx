import React, { useState } from "react";
import axios from "axios";
import { Settings, Lock, LogOut } from "lucide-react";

export default function DivisionUserSettings() {
  const [passwords, setPasswords] = useState({
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // 🔁 Handle password input changes
  const handlePasswordChange = (e) => {
    setPasswords({ ...passwords, [e.target.name]: e.target.value });
  };

  // ✅ Change Password
  const handlePasswordUpdate = async () => {
    if (!passwords.oldPassword || !passwords.newPassword || !passwords.confirmPassword) {
      setMessage("⚠️ Please fill in all password fields.");
      return;
    }

    if (passwords.newPassword !== passwords.confirmPassword) {
      setMessage("❌ New passwords do not match.");
      return;
    }

    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      const res = await axios.put(
        "http://localhost:5000/api/divisionuser/change-password",
        {
          oldPassword: passwords.oldPassword,
          newPassword: passwords.newPassword,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setMessage(res.data.message || "✅ Password updated successfully!");
      setPasswords({ oldPassword: "", newPassword: "", confirmPassword: "" });
    } catch (err) {
      console.error("Password update error:", err);
      if (err.response?.status === 400) {
        setMessage("❌ Incorrect current password.");
      } else {
        setMessage("❌ Failed to update password. Try again later.");
      }
    } finally {
      setLoading(false);
    }
  };

  // 🚪 Logout
  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/login";
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen rounded-lg shadow-inner space-y-8">
      {/* Header */}
      <div className="flex items-center gap-2 text-blue-700">
        <Settings size={26} />
        <h1 className="text-2xl font-bold">Division User — Settings</h1>
      </div>

      {/* Alerts */}
      {message && (
        <div
          className={`p-3 rounded text-center font-medium ${
            message.includes("✅")
              ? "bg-green-100 text-green-700"
              : message.includes("⚠️")
              ? "bg-yellow-100 text-yellow-700"
              : "bg-red-100 text-red-700"
          }`}
        >
          {message}
        </div>
      )}

      {/* Password Change */}
      <div className="bg-white shadow-md rounded-xl p-6 border border-gray-200">
        <h2 className="text-lg font-semibold mb-4 text-gray-800 flex items-center gap-2">
          <Lock size={18} /> Change Password
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Old Password */}
          <div>
            <label className="block text-gray-700 mb-1">Current Password</label>
            <input
              type="password"
              name="oldPassword"
              value={passwords.oldPassword}
              onChange={handlePasswordChange}
              placeholder="Enter your current password"
              className="border border-gray-300 rounded w-full px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          {/* New Password */}
          <div>
            <label className="block text-gray-700 mb-1">New Password</label>
            <input
              type="password"
              name="newPassword"
              value={passwords.newPassword}
              onChange={handlePasswordChange}
              placeholder="Enter new password"
              className="border border-gray-300 rounded w-full px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          {/* Confirm Password */}
          <div className="md:col-span-2">
            <label className="block text-gray-700 mb-1">Confirm New Password</label>
            <input
              type="password"
              name="confirmPassword"
              value={passwords.confirmPassword}
              onChange={handlePasswordChange}
              placeholder="Re-enter new password"
              className="border border-gray-300 rounded w-full px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>
        </div>

        <button
          onClick={handlePasswordUpdate}
          disabled={loading}
          className={`mt-5 ${
            loading ? "bg-green-400" : "bg-green-600 hover:bg-green-700"
          } text-white px-5 py-2 rounded transition`}
        >
          {loading ? "Updating..." : "Update Password"}
        </button>
      </div>

      {/* Logout */}
      <div className="mt-10 bg-white border border-gray-200 shadow-sm rounded-xl p-5 flex justify-between items-center">
        <h2 className="text-lg font-semibold text-red-600 flex items-center gap-2">
          <LogOut size={18} /> Logout
        </h2>
        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition"
        >
          Logout
        </button>
      </div>
    </div>
  );
}

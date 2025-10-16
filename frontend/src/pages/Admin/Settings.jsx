import React, { useEffect, useState } from "react";
import axios from "axios";

export default function AdminSettings() {
  const [adminInfo, setAdminInfo] = useState({
    name: "",
    email: "",
    notifyUpdates: false,
  });

  const [passwords, setPasswords] = useState({
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [message, setMessage] = useState("");
  const userId = localStorage.getItem("userId");
  const userEmail = localStorage.getItem("userEmail");

  // ✅ Load admin details on mount
  useEffect(() => {
    if (!userId || userId === "null") {
      setMessage("❌ Missing user ID. Please log in again.");
      return;
    }

    // Load user data from backend or from localStorage
    const loadUserInfo = async () => {
      try {
        // (Optional) you can fetch actual user from backend if needed
        setAdminInfo({
          name: "Admin User",
          email: userEmail || "unknown@system.com",
          notifyUpdates: true,
        });
      } catch (err) {
        console.error("Error loading admin info:", err);
        setMessage("⚠️ Could not load admin info.");
      }
    };

    loadUserInfo();
  }, [userId, userEmail]);

  // ✅ Handle text/checkbox changes
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setAdminInfo((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handlePasswordChange = (e) => {
    setPasswords({ ...passwords, [e.target.name]: e.target.value });
  };

  // ✅ Save Profile
  const handleSaveProfile = async () => {
    if (!userId || userId === "null") {
      setMessage("❌ Missing user ID. Please log in again.");
      return;
    }

    try {
      await axios.put(`http://localhost:5000/api/admin/update-profile/${userId}`, adminInfo);
      setMessage("✅ Profile updated successfully!");
    } catch (error) {
      console.error("Profile update error:", error);
      setMessage("❌ Failed to update profile.");
    }
  };

  // ✅ Update Password
  const handlePasswordUpdate = async () => {
    if (!userId || userId === "null") {
      setMessage("❌ Missing user ID. Please log in again.");
      return;
    }

    if (passwords.newPassword !== passwords.confirmPassword) {
      setMessage("❌ New passwords do not match.");
      return;
    }

    try {
      await axios.put(`http://localhost:5000/api/admin/change-password/${userId}`, passwords);
      setMessage("✅ Password updated successfully!");
      setPasswords({ oldPassword: "", newPassword: "", confirmPassword: "" });
    } catch (error) {
      console.error("Password change error:", error);
      setMessage("❌ Failed to update password.");
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen rounded-lg shadow-inner">
      <h1 className="text-2xl font-bold mb-4">⚙️ Admin Settings</h1>

      {message && (
        <div
          className={`mb-4 font-medium ${
            message.includes("✅") ? "text-green-600" : "text-red-600"
          }`}
        >
          {message}
        </div>
      )}

      {/* 🧑‍💼 Profile Info */}
      <div className="bg-white shadow-md rounded-lg p-6 mb-8">
        <h2 className="text-lg font-semibold mb-4">👤 Profile Information</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-gray-700 mb-1">Full Name</label>
            <input
              type="text"
              name="name"
              value={adminInfo.name}
              onChange={handleChange}
              className="border rounded w-full px-3 py-2"
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-1">Email</label>
            <input
              type="email"
              name="email"
              value={adminInfo.email}
              disabled
              className="border rounded w-full px-3 py-2 bg-gray-100 cursor-not-allowed"
            />
          </div>

          <div className="flex items-center mt-2 md:col-span-2">
            <input
              type="checkbox"
              name="notifyUpdates"
              checked={adminInfo.notifyUpdates}
              onChange={handleChange}
              className="mr-2"
            />
            <label className="text-gray-700">
              Receive email notifications for reports & updates
            </label>
          </div>
        </div>

        <button
          onClick={handleSaveProfile}
          className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        >
          Save Profile
        </button>
      </div>

      {/* 🔒 Password Change */}
      <div className="bg-white shadow-md rounded-lg p-6">
        <h2 className="text-lg font-semibold mb-4">🔒 Change Password</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-gray-700 mb-1">Current Password</label>
            <input
              type="password"
              name="oldPassword"
              value={passwords.oldPassword}
              onChange={handlePasswordChange}
              className="border rounded w-full px-3 py-2"
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-1">New Password</label>
            <input
              type="password"
              name="newPassword"
              value={passwords.newPassword}
              onChange={handlePasswordChange}
              className="border rounded w-full px-3 py-2"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-gray-700 mb-1">
              Confirm New Password
            </label>
            <input
              type="password"
              name="confirmPassword"
              value={passwords.confirmPassword}
              onChange={handlePasswordChange}
              className="border rounded w-full px-3 py-2"
            />
          </div>
        </div>

        <button
          onClick={handlePasswordUpdate}
          className="mt-4 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
        >
          Update Password
        </button>
      </div>
    </div>
  );
}

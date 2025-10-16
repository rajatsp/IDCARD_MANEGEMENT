// ✅ src/pages/SuperAdmin/Settings.jsx
import React, { useState, useEffect } from "react";
import axios from "axios";

export default function SuperAdminSettings() {
  const [platformConfig, setPlatformConfig] = useState({
    systemName: "",
    contactEmail: "",
    maintenanceMode: false,
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  // 🧠 Fetch settings from backend on load
  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/superadmin/settings");
        if (res.data) {
          setPlatformConfig(res.data);
        }
      } catch (error) {
        console.error("Error loading settings:", error);
        setMessage("⚠️ Failed to load settings.");
      } finally {
        setLoading(false);
      }
    };

    fetchSettings();
  }, []);

  // 🔄 Handle input change
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setPlatformConfig({
      ...platformConfig,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  // 💾 Save settings to backend
  const handleSave = async () => {
    try {
      await axios.put("http://localhost:5000/api/superadmin/settings", platformConfig);
      setMessage("✅ Settings saved successfully!");
    } catch (err) {
      console.error(err);
      setMessage("❌ Failed to update settings.");
    }
  };

  if (loading) {
    return <p className="p-6 text-gray-500">⏳ Loading settings...</p>;
  }

  return (
    <div className="p-6 bg-gray-50 min-h-screen rounded-lg shadow-inner">
      <h1 className="text-2xl font-bold mb-4 text-blue-700">⚙️ Super Admin Settings</h1>

      {message && (
        <p
          className={`mb-4 font-semibold ${
            message.includes("✅")
              ? "text-green-600"
              : message.includes("⚠️")
              ? "text-yellow-600"
              : "text-red-600"
          }`}
        >
          {message}
        </p>
      )}

      {/* General Platform Settings */}
      <div className="bg-white shadow-md rounded-lg p-6 mb-8 border border-gray-200">
        <h2 className="text-lg font-semibold mb-4 text-gray-800">
          🌐 Platform Configuration
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-gray-700 mb-1">System Name</label>
            <input
              type="text"
              name="systemName"
              value={platformConfig.systemName}
              onChange={handleChange}
              className="border rounded w-full px-3 py-2 focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-1">Contact Email</label>
            <input
              type="email"
              name="contactEmail"
              value={platformConfig.contactEmail}
              onChange={handleChange}
              className="border rounded w-full px-3 py-2 focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="flex items-center mt-2 md:col-span-2">
            <input
              type="checkbox"
              name="maintenanceMode"
              checked={platformConfig.maintenanceMode}
              onChange={handleChange}
              className="mr-2"
            />
            <label className="text-gray-700">Enable Maintenance Mode</label>
          </div>
        </div>

        <button
          onClick={handleSave}
          className="mt-5 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        >
          Save Settings
        </button>
      </div>

      {/* Admin Control Section */}
      <div className="bg-white shadow-md rounded-lg p-6 border border-gray-200">
        <h2 className="text-lg font-semibold mb-4 text-gray-800">
          🧑‍💼 Admin Management Controls
        </h2>
        <p className="text-gray-600 mb-3">
          As a Super Admin, you can manage access levels, deactivate admins, or
          adjust global system controls here. (Feature coming soon.)
        </p>

        <ul className="list-disc ml-6 text-gray-700">
          <li>Deactivate an Admin account</li>
          <li>Reset organization credentials</li>
          <li>View system logs / audit trail</li>
        </ul>
      </div>
    </div>
  );
}

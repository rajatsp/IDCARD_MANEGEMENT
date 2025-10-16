// ✅ frontend/src/pages/SuperAdmin/ManageAdmins.jsx
import React, { useState, useEffect } from "react";
import axios from "axios";

const ManageAdmins = () => {
  const [admins, setAdmins] = useState([]);
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");
  const [confirmDelete, setConfirmDelete] = useState({ show: false, id: null });

  useEffect(() => {
    fetchAdmins();
  }, []);

  const fetchAdmins = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/superadmin/admins");
      setAdmins(res.data);
    } catch (error) {
      console.error("Error fetching admins:", error);
    }
  };

  const handleAddAdmin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "http://localhost:5000/api/superadmin/admins",
        formData
      );
      setMessage(res.data.message);
      setFormData({ email: "", password: "" });
      fetchAdmins();
    } catch (error) {
      setMessage(error.response?.data?.message || "❌ Failed to add admin.");
    }
  };

  const handleDeactivate = async (id) => {
    await axios.put(`http://localhost:5000/api/superadmin/admins/${id}/deactivate`);
    fetchAdmins();
  };

  const handleReactivate = async (id) => {
    await axios.put(`http://localhost:5000/api/superadmin/admins/${id}/reactivate`);
    fetchAdmins();
  };

  const handleDeleteAdmin = async () => {
    if (!confirmDelete.id) return;
    try {
      await axios.delete(`http://localhost:5000/api/superadmin/admins/${confirmDelete.id}`);
      setMessage("🗑 Admin deleted successfully");
      setConfirmDelete({ show: false, id: null });
      fetchAdmins();
    } catch (error) {
      setMessage("❌ Failed to delete admin");
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-bold mb-4">👥 Manage Admins</h1>

      {message && (
        <div
          className={`mb-4 font-semibold ${
            message.includes("✅") || message.includes("🗑")
              ? "text-green-600"
              : "text-red-600"
          }`}
        >
          {message}
        </div>
      )}

      {/* Add Admin Form */}
      <form onSubmit={handleAddAdmin} className="mb-6 flex gap-3">
        <input
          type="email"
          placeholder="Admin Email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          required
          className="border px-3 py-2 rounded w-1/3"
        />
        <input
          type="password"
          placeholder="Password"
          value={formData.password}
          onChange={(e) => setFormData({ ...formData, password: e.target.value })}
          required
          className="border px-3 py-2 rounded w-1/3"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Add Admin
        </button>
      </form>

      {/* Admins Table */}
      <table className="w-full border-collapse border">
        <thead>
          <tr className="bg-blue-600 text-white">
            <th className="p-3 text-left">Email</th>
            <th className="p-3 text-left">Role</th>
            <th className="p-3 text-left">Status</th>
            <th className="p-3 text-left">Actions</th>
          </tr>
        </thead>
        <tbody>
          {admins.length === 0 ? (
            <tr>
              <td colSpan="4" className="text-center p-4 text-gray-500">
                No admins found.
              </td>
            </tr>
          ) : (
            admins.map((admin) => (
              <tr key={admin._id} className="border hover:bg-gray-100">
                <td className="p-3">{admin.email}</td>
                <td className="p-3">{admin.role}</td>
                <td className="p-3">
                  <span
                    className={`px-2 py-1 rounded text-sm ${
                      admin.status === "Active"
                        ? "bg-green-200 text-green-800"
                        : "bg-red-200 text-red-800"
                    }`}
                  >
                    {admin.status}
                  </span>
                </td>
                <td className="p-3 flex gap-2">
                  {admin.status === "Active" ? (
                    <button
                      onClick={() => handleDeactivate(admin._id)}
                      className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600"
                    >
                      Deactivate
                    </button>
                  ) : (
                    <button
                      onClick={() => handleReactivate(admin._id)}
                      className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700"
                    >
                      Activate
                    </button>
                  )}
                  <button
                    onClick={() =>
                      setConfirmDelete({ show: true, id: admin._id })
                    }
                    className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {/* 🗑 Delete Confirmation Modal */}
      {confirmDelete.show && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg text-center">
            <h2 className="text-lg font-semibold mb-4 text-gray-800">
              Are you sure you want to delete this admin?
            </h2>
            <div className="flex justify-center gap-4">
              <button
                onClick={handleDeleteAdmin}
                className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
              >
                Yes, Delete
              </button>
              <button
                onClick={() => setConfirmDelete({ show: false, id: null })}
                className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageAdmins;

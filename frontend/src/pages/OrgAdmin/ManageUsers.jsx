import React, { useState, useEffect } from "react";
import axios from "axios";
import { Users, Edit3, Trash2, ToggleRight, ToggleLeft } from "lucide-react";

export default function ManageUsers() {
  const [users, setUsers] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    division: "",
    password: "",
  });
  const [editingUser, setEditingUser] = useState(null);
  const [loading, setLoading] = useState(false);

  // ✅ Fetch all division users on mount
  useEffect(() => {
    fetchUsers();
  }, []);

  // 🔹 Get Users from API
  const fetchUsers = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/orgadmin/users");
      setUsers(res.data);
    } catch (err) {
      console.error("Error fetching users:", err);
      alert("Failed to fetch users.");
    }
  };

  // 🔹 Add or Update a User
  const handleAddOrUpdate = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.division || !formData.password) {
      alert("Please fill in all fields.");
      return;
    }

    setLoading(true);
    try {
      if (editingUser) {
        // Update existing user
        await axios.put(`http://localhost:5000/api/orgadmin/users/${editingUser._id}`, formData);
        alert("✅ User updated successfully!");
      } else {
        // Create new user
        await axios.post("http://localhost:5000/api/orgadmin/users", formData);
        alert("✅ User added successfully!");
      }

      setFormData({ name: "", email: "", division: "", password: "" });
      setEditingUser(null);
      fetchUsers(); // refresh table
    } catch (err) {
      console.error("Error saving user:", err);
      alert("❌ Failed to save user.");
    } finally {
      setLoading(false);
    }
  };

  // ✏️ Edit user
  const handleEdit = (user) => {
    setEditingUser(user);
    setFormData({
      name: user.name,
      email: user.email,
      division: user.division,
      password: "",
    });
  };

  // 🗑️ Delete user
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;

    try {
      await axios.delete(`http://localhost:5000/api/orgadmin/users/${id}`);
      alert("✅ User deleted successfully!");
      fetchUsers();
    } catch (err) {
      console.error("Error deleting user:", err);
      alert("❌ Failed to delete user.");
    }
  };

  // 🔄 Toggle user status
  const toggleStatus = async (user) => {
    try {
      const newStatus = user.status === "Active" ? "Inactive" : "Active";
      await axios.put(`http://localhost:5000/api/orgadmin/users/${user._id}/status`, {
        status: newStatus,
      });
      fetchUsers();
    } catch (err) {
      console.error("Error updating user status:", err);
      alert("❌ Failed to update user status.");
    }
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-blue-700 flex items-center gap-2">
          <Users size={22} />
          Manage Division-Level Users
        </h1>
        <p className="text-gray-600 mt-1">
          Create and manage user accounts for each division or department.
        </p>
      </div>

      {/* Add/Edit User Form */}
      <div className="bg-white shadow-md rounded-xl p-6 border border-gray-200">
        <h2 className="text-lg font-semibold mb-4 text-gray-800">
          {editingUser ? "✏️ Edit User" : "➕ Add New User"}
        </h2>

        <form onSubmit={handleAddOrUpdate} className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <input
            type="text"
            placeholder="Full Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-blue-500"
          />

          <input
            type="email"
            placeholder="Email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-blue-500"
          />

          <input
            type="text"
            placeholder="Division"
            value={formData.division}
            onChange={(e) => setFormData({ ...formData, division: e.target.value })}
            className="border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-blue-500"
          />

          <input
            type="password"
            placeholder="Default Password"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            className="border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-blue-500"
          />

          <button
            type="submit"
            disabled={loading}
            className="col-span-full mt-4 bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-700 transition"
          >
            {loading ? "Saving..." : editingUser ? "Update User" : "Add User"}
          </button>
        </form>
      </div>

      {/* User List Table */}
      <div className="bg-white shadow-md rounded-xl p-6 border border-gray-200">
        <h2 className="text-lg font-semibold mb-4 text-gray-800">📋 User List</h2>

        {users.length === 0 ? (
          <p className="text-gray-500 text-center">No division users found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border border-gray-200 text-sm md:text-base">
              <thead className="bg-gray-100 text-gray-700">
                <tr>
                  <th className="px-4 py-2 border">Name</th>
                  <th className="px-4 py-2 border">Email</th>
                  <th className="px-4 py-2 border">Division</th>
                  <th className="px-4 py-2 border text-center">Status</th>
                  <th className="px-4 py-2 border text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u._id} className="hover:bg-gray-50">
                    <td className="border px-4 py-2">{u.name}</td>
                    <td className="border px-4 py-2">{u.email}</td>
                    <td className="border px-4 py-2">{u.division}</td>
                    <td className="border px-4 py-2 text-center">
                      <span
                        className={`inline-flex items-center gap-1 px-3 py-1 rounded text-sm font-medium ${
                          u.status === "Active"
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {u.status}
                      </span>
                    </td>
                    <td className="border px-4 py-2 text-center space-x-2">
                      <button
                        onClick={() => toggleStatus(u)}
                        className="text-gray-700 hover:text-blue-600"
                        title="Toggle Status"
                      >
                        {u.status === "Active" ? (
                          <ToggleRight size={18} />
                        ) : (
                          <ToggleLeft size={18} />
                        )}
                      </button>
                      <button
                        onClick={() => handleEdit(u)}
                        className="text-blue-600 hover:text-blue-800"
                        title="Edit"
                      >
                        <Edit3 size={18} />
                      </button>
                      <button
                        onClick={() => handleDelete(u._id)}
                        className="text-red-600 hover:text-red-800"
                        title="Delete"
                      >
                        <Trash2 size={18} />
                      </button>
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

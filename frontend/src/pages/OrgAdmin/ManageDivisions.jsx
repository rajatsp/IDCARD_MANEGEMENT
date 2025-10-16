import React, { useState, useEffect } from "react";
import axios from "axios";
import { Building2, Edit3, Trash2, ToggleLeft, ToggleRight } from "lucide-react";

export default function ManageDivisions() {
  const [divisions, setDivisions] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [editingDivision, setEditingDivision] = useState(null);
  const [loading, setLoading] = useState(false);

  // ✅ Fetch all divisions when component mounts
  useEffect(() => {
    fetchDivisions();
  }, []);

  const fetchDivisions = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/orgadmin/divisions");
      setDivisions(res.data);
    } catch (err) {
      console.error("Error fetching divisions:", err);
      alert("Failed to fetch divisions.");
    }
  };

  const handleAddOrUpdate = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.password) {
      return alert("Please fill all fields.");
    }

    setLoading(true);
    try {
      if (editingDivision) {
        // Update existing division
        await axios.put(
          `http://localhost:5000/api/orgadmin/divisions/${editingDivision._id}`,
          formData
        );
        alert("✅ Division updated successfully!");
      } else {
        // Create new division
        await axios.post("http://localhost:5000/api/orgadmin/divisions", formData);
        alert("✅ Division added successfully!");
      }

      setFormData({ name: "", email: "", password: "" });
      setEditingDivision(null);
      fetchDivisions();
    } catch (err) {
      console.error("Error saving division:", err);
      alert("❌ Failed to save division.");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (division) => {
    setEditingDivision(division);
    setFormData({
      name: division.name,
      email: division.email,
      password: "",
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this division?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/orgadmin/divisions/${id}`);
      alert("✅ Division deleted successfully!");
      fetchDivisions();
    } catch (err) {
      console.error("Error deleting division:", err);
      alert("❌ Failed to delete division.");
    }
  };

  const toggleStatus = async (division) => {
    try {
      const updatedStatus = division.status === "Active" ? "Inactive" : "Active";
      await axios.put(
        `http://localhost:5000/api/orgadmin/divisions/${division._id}/status`,
        { status: updatedStatus }
      );
      fetchDivisions();
    } catch (err) {
      console.error("Error toggling status:", err);
      alert("❌ Failed to update division status.");
    }
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-blue-700 flex items-center gap-2">
          <Building2 size={22} />
          Manage Divisions
        </h1>
        <p className="text-gray-600 mt-1">
          Create and manage division-level accounts within your organization.
        </p>
      </div>

      {/* Form Section */}
      <div className="bg-white shadow-md rounded-xl p-6 border border-gray-200">
        <h2 className="text-lg font-semibold mb-4 text-gray-800">
          {editingDivision ? "✏️ Edit Division" : "➕ Add New Division"}
        </h2>

        <form onSubmit={handleAddOrUpdate} className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            type="text"
            placeholder="Division Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-blue-500"
          />

          <input
            type="email"
            placeholder="Division Email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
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
            className="mt-2 bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-700 transition"
          >
            {loading ? "Saving..." : editingDivision ? "Update Division" : "Add Division"}
          </button>
        </form>
      </div>

      {/* Table Section */}
      <div className="bg-white shadow-md rounded-xl p-6 border border-gray-200">
        <h2 className="text-lg font-semibold mb-4 text-gray-800">📋 Division List</h2>

        {divisions.length === 0 ? (
          <p className="text-gray-500 text-center">No divisions found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border border-gray-200 text-sm md:text-base">
              <thead className="bg-gray-100 text-gray-700">
                <tr>
                  <th className="px-4 py-2 border">Name</th>
                  <th className="px-4 py-2 border">Email</th>
                  <th className="px-4 py-2 border text-center">Status</th>
                  <th className="px-4 py-2 border text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {divisions.map((div) => (
                  <tr key={div._id} className="hover:bg-gray-50">
                    <td className="border px-4 py-2">{div.name}</td>
                    <td className="border px-4 py-2">{div.email}</td>
                    <td className="border px-4 py-2 text-center">
                      <span
                        className={`inline-flex items-center gap-1 px-3 py-1 rounded text-sm font-medium ${
                          div.status === "Active"
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {div.status}
                      </span>
                    </td>
                    <td className="border px-4 py-2 text-center space-x-2">
                      <button
                        onClick={() => toggleStatus(div)}
                        className="text-gray-700 hover:text-blue-600"
                        title="Toggle Status"
                      >
                        {div.status === "Active" ? (
                          <ToggleRight size={18} />
                        ) : (
                          <ToggleLeft size={18} />
                        )}
                      </button>
                      <button
                        onClick={() => handleEdit(div)}
                        className="text-blue-600 hover:text-blue-800"
                        title="Edit"
                      >
                        <Edit3 size={18} />
                      </button>
                      <button
                        onClick={() => handleDelete(div._id)}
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

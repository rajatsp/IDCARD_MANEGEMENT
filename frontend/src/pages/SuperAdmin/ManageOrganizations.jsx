// ✅ frontend/src/pages/SuperAdmin/ManageOrganizations.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";

const ManageOrganizations = () => {
  const [organizations, setOrganizations] = useState([]);
  const [formData, setFormData] = useState({ name: "", email: "", address: "" });
  const [editingOrg, setEditingOrg] = useState(null);

  useEffect(() => {
    fetchOrganizations();
  }, []);

  const fetchOrganizations = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/organizations");
      setOrganizations(res.data);
    } catch (error) {
      console.error("Error fetching organizations:", error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingOrg) {
        await axios.put(`http://localhost:5000/api/organizations/${editingOrg._id}`, formData);
      } else {
        await axios.post("http://localhost:5000/api/organizations", formData);
      }

      setFormData({ name: "", email: "", address: "" });
      setEditingOrg(null);
      fetchOrganizations();
    } catch (error) {
      console.error("Error saving organization:", error);
    }
  };

  const handleEdit = (org) => {
    setEditingOrg(org);
    setFormData({ name: org.name, email: org.email, address: org.address });
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/organizations/${id}`);
      fetchOrganizations();
    } catch (error) {
      console.error("Error deleting organization:", error);
    }
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-semibold mb-6">Manage Organizations</h1>

      <form onSubmit={handleSubmit} className="mb-6 flex flex-wrap gap-4">
        <input
          type="text"
          placeholder="Organization Name"
          className="border p-2 rounded-md"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        />
        <input
          type="email"
          placeholder="Email"
          className="border p-2 rounded-md"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        />
        <input
          type="text"
          placeholder="Address"
          className="border p-2 rounded-md"
          value={formData.address}
          onChange={(e) => setFormData({ ...formData, address: e.target.value })}
        />
        <button className="bg-blue-600 text-white px-4 py-2 rounded-md">
          {editingOrg ? "Update Organization" : "Add Organization"}
        </button>
      </form>

      <table className="min-w-full bg-white rounded-lg shadow-md">
        <thead>
          <tr className="bg-blue-600 text-white">
            <th className="p-3 text-left">Name</th>
            <th className="p-3 text-left">Email</th>
            <th className="p-3 text-left">Address</th>
            <th className="p-3 text-left">Actions</th>
          </tr>
        </thead>
        <tbody>
          {organizations.map((org) => (
            <tr key={org._id} className="border-b hover:bg-gray-50 transition">
              <td className="p-3">{org.name}</td>
              <td className="p-3">{org.email}</td>
              <td className="p-3">{org.address}</td>
              <td className="p-3 space-x-2">
                <button
                  onClick={() => handleEdit(org)}
                  className="bg-yellow-500 text-white px-3 py-1 rounded-md"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(org._id)}
                  className="bg-red-500 text-white px-3 py-1 rounded-md"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ManageOrganizations;

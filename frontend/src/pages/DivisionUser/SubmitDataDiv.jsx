// frontend/src/pages/DivisionUser/SubmitDataDiv.jsx
import React, { useState } from "react";
import axios from "axios";

const SubmitDataDiv = () => {
  const [formData, setFormData] = useState({
    name: "",
    employeeId: "",
    address: "",
    division: "",
    photo: null,
  });
  const [loading, setLoading] = useState(false);

  // 🔹 Handle input changes
  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData({
      ...formData,
      [name]: files ? files[0] : value,
    });
  };

  // ✅ Submit member data to backend
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.employeeId || !formData.division) {
      alert("⚠️ Please fill all required fields.");
      return;
    }

    setLoading(true);

    try {
      const token = localStorage.getItem("token");
      const data = new FormData();

      data.append("name", formData.name);
      data.append("employeeId", formData.employeeId);
      data.append("address", formData.address);
      data.append("division", formData.division); // ✅ Correct key name
      data.append("status", "Pending");

      if (formData.photo) {
        data.append("photo", formData.photo);
      }

      // 🔹 POST request to backend
      await axios.post("http://localhost:5000/api/divisionuser/members", data, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      alert("✅ Member data submitted successfully!");
      setFormData({
        name: "",
        employeeId: "",
        address: "",
        division: "",
        photo: null,
      });
    } catch (error) {
      console.error("❌ Error submitting member data:", error);
      alert(
        error.response?.data?.error ||
          "Failed to submit data. Please try again later."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold text-purple-700">
        Division User — Submit Data
      </h1>

      <p className="text-gray-600 mb-6">
        Submit member details for your division here. Once submitted, they’ll
        appear under “Members” and be visible to your Organization Admin for
        approval.
      </p>

      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-xl shadow-md space-y-4 max-w-lg"
      >
        {/* Name */}
        <div>
          <label className="block text-sm font-semibold text-gray-700">
            Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full mt-1 border border-gray-300 rounded px-3 py-2 focus:ring focus:ring-purple-300 focus:outline-none"
          />
        </div>

        {/* Employee ID */}
        <div>
          <label className="block text-sm font-semibold text-gray-700">
            Employee ID <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="employeeId"
            value={formData.employeeId}
            onChange={handleChange}
            required
            className="w-full mt-1 border border-gray-300 rounded px-3 py-2"
          />
        </div>

        {/* Division */}
        <div>
          <label className="block text-sm font-semibold text-gray-700">
            Division / Department <span className="text-red-500">*</span>
          </label>
          {/* 🔽 Dropdown for predefined divisions */}
          <select
            name="division"
            value={formData.division}
            onChange={handleChange}
            required
            className="w-full mt-1 border border-gray-300 rounded px-3 py-2 focus:ring focus:ring-purple-300 focus:outline-none"
          >
            <option value="">Select Division</option>
            <option value="IT">IT</option>
            <option value="HR">HR</option>
            <option value="Finance">Finance</option>
            <option value="Business">Business</option>
            <option value="Admin">Admin</option>
          </select>
        </div>

        {/* Address */}
        <div>
          <label className="block text-sm font-semibold text-gray-700">
            Address
          </label>
          <textarea
            name="address"
            value={formData.address}
            onChange={handleChange}
            rows="3"
            className="w-full mt-1 border border-gray-300 rounded px-3 py-2"
          ></textarea>
        </div>

        {/* Photo Upload */}
        <div>
          <label className="block text-sm font-semibold text-gray-700">
            Upload Photo
          </label>
          <input
            type="file"
            name="photo"
            accept="image/*"
            onChange={handleChange}
            className="w-full mt-1 border border-gray-300 rounded px-3 py-2"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className={`w-full py-2 rounded-lg font-semibold text-white transition ${
            loading
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-purple-600 hover:bg-purple-700"
          }`}
        >
          {loading ? "Submitting..." : "Submit Data"}
        </button>
      </form>
    </div>
  );
};

export default SubmitDataDiv;

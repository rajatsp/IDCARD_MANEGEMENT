import React, { useEffect, useState } from "react";
import axios from "axios";
import { User, MapPin, IdCard } from "lucide-react";

export default function OrgAdminMembers() {
  const [members, setMembers] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchMembers = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/members/all", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setMembers(res.data);
      } catch (err) {
        console.error("Error fetching members:", err);
        alert("❌ Failed to load members.");
      }
    };
    fetchMembers();
  }, [token]);

  const updateStatus = async (id, action) => {
    try {
      const res = await axios.put(
        `http://localhost:5000/api/members/${id}/${action}`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert(res.data.message);
      setMembers((prev) =>
        prev.map((m) =>
          m._id === id
            ? { ...m, status: action === "approve" ? "Approved" : "Rejected" }
            : m
        )
      );
    } catch (err) {
      console.error("Error updating status:", err);
      alert("❌ Failed to update member status.");
    }
  };

  // 🎨 Division-based color badge
  const getDivisionColor = (division) => {
    const colors = {
      IT: "bg-blue-500",
      HR: "bg-green-500",
      Business: "bg-orange-500",
      Finance: "bg-purple-500",
      default: "bg-gray-500",
    };
    return colors[division] || colors.default;
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto bg-white p-6 rounded-2xl shadow-lg">
        <h2 className="text-2xl font-bold mb-6 text-blue-700 border-b pb-2 flex items-center gap-2">
          🗂️ Member Approval Panel
        </h2>

        {members.length === 0 ? (
          <p className="text-center text-gray-500 py-8">
            No members found to review.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {members.map((m) => (
              <div
                key={m._id}
                className="relative bg-gradient-to-br from-blue-600 to-blue-400 text-white rounded-xl shadow-lg p-4 flex flex-col items-center border border-blue-700"
              >
                {/* Division badge */}
                <span
                  className={`absolute top-2 left-2 text-xs font-semibold px-2 py-1 rounded-full ${getDivisionColor(
                    m.division
                  )} text-white`}
                >
                  {m.division || "Division"}
                </span>

                {/* Profile photo */}
                <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-white shadow mb-3">
                  <img
                    src={
                      m.photo
                        ? m.photo.startsWith("http")
                          ? m.photo
                          : `http://localhost:5000/uploads/${m.photo}`
                        : "https://cdn-icons-png.flaticon.com/512/847/847969.png"
                    }
                    alt={m.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Header */}
                <div className="text-center mb-2">
                  <h4 className="text-lg font-bold tracking-wide">
                    {m.name || "No Name"}
                  </h4>
                  <p className="text-xs opacity-90">Organization ID Card</p>
                </div>

                {/* Divider */}
                <div className="w-full border-t border-white/40 my-2"></div>

                {/* Info */}
                <div className="text-sm text-center space-y-1">
                  <p className="flex items-center justify-center gap-2">
                    <User size={14} /> <span>{m.name}</span>
                  </p>
                  <p className="flex items-center justify-center gap-2">
                    <IdCard size={14} /> <span>ID: {m.employeeId}</span>
                  </p>
                  {m.address && (
                    <p className="flex items-center justify-center gap-2 text-xs text-white/90">
                      <MapPin size={12} /> {m.address}
                    </p>
                  )}
                </div>

                {/* Buttons */}
                <div className="mt-4 flex gap-2">
                  <button
                    onClick={() => updateStatus(m._id, "approve")}
                    disabled={m.status === "Approved"}
                    className="px-4 py-1 bg-green-600 hover:bg-green-700 rounded-lg text-white text-sm font-semibold disabled:opacity-50"
                  >
                    Approve
                  </button>
                  <button
                    onClick={() => updateStatus(m._id, "reject")}
                    disabled={m.status === "Rejected"}
                    className="px-4 py-1 bg-red-500 hover:bg-red-600 rounded-lg text-white text-sm font-semibold disabled:opacity-50"
                  >
                    Reject
                  </button>
                </div>

                {/* Status badge */}
                <span
                  className={`mt-4 px-3 py-1 text-xs font-semibold rounded-full ${
                    m.status === "Pending"
                      ? "bg-yellow-300 text-yellow-900"
                      : m.status === "Approved"
                      ? "bg-green-300 text-green-900"
                      : m.status === "Rejected"
                      ? "bg-red-300 text-red-900"
                      : "bg-gray-300 text-gray-800"
                  }`}
                >
                  {m.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

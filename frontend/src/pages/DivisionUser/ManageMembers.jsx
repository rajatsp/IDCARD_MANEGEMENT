import React, { useEffect, useState } from "react";
import axios from "axios";
import { Trash2, User, MapPin, IdCard } from "lucide-react";

export default function DivisionUserMembers() {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem("token");

  // ✅ Fetch ALL members from backend (not just one division)
  useEffect(() => {
    const fetchMembers = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/divisionuser/members", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setMembers(res.data);
      } catch (err) {
        console.error("Error loading members:", err);
        alert("❌ Failed to load members. Please check backend connection.");
      } finally {
        setLoading(false);
      }
    };
    fetchMembers();
  }, [token]);

  // ✅ Delete a member
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this member?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/members/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMembers((prev) => prev.filter((m) => m._id !== id));
    } catch {
      alert("❌ Failed to delete member");
    }
  };

  // 🎨 Division color mapping for visual clarity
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
        <h2 className="text-2xl font-bold mb-6 text-blue-700 border-b pb-2">
          👥 All Members (Across Divisions)
        </h2>

        {loading ? (
          <p className="text-gray-500 text-center">Loading members...</p>
        ) : members.length === 0 ? (
          <p className="text-gray-500 text-center py-8">
            No members found in any division.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {members.map((m) => (
              <div
                key={m._id}
                className="relative bg-gradient-to-br from-blue-600 to-blue-400 text-white rounded-xl shadow-lg p-4 flex flex-col items-center border border-blue-700"
              >
                {/* Delete button */}
                <button
                  onClick={() => handleDelete(m._id)}
                  className="absolute top-2 right-2 bg-red-500 hover:bg-red-600 text-white p-1 rounded-full"
                >
                  <Trash2 size={16} />
                </button>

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

                {/* Division badge */}
                <span
                  className={`absolute top-2 left-2 text-xs font-semibold px-2 py-1 rounded-full ${getDivisionColor(
                    m.division
                  )} text-white`}
                >
                  {m.division || "N/A"}
                </span>

                {/* Header */}
                <div className="text-center mb-2">
                  <h4 className="text-lg font-bold tracking-wide">
                    {m.division || "Division Name"}
                  </h4>
                  <p className="text-xs opacity-90">Organization ID Card</p>
                </div>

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

                {/* Status */}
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

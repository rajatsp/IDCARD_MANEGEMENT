import React, { useState, useEffect } from "react";
import axios from "axios";

const SubmitData = () => {
  const [submissions, setSubmissions] = useState([]);
  const [message, setMessage] = useState("");
  const token = localStorage.getItem("token");

  // ✅ Fetch divisions dynamically from backend
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/members/all", {
          headers: { Authorization: `Bearer ${token}` },
        });

        // ✅ Group members by division
        const grouped = res.data.reduce((acc, member) => {
          const division = member.division || "Unknown Division";
          if (!acc[division]) acc[division] = [];
          acc[division].push(member);
          return acc;
        }, {});

        // ✅ Transform into array for table
        const formatted = Object.keys(grouped).map((division, i) => {
          const pendingCount = grouped[division].filter(
            (m) => m.status === "Pending"
          ).length;
          const approvedCount = grouped[division].filter(
            (m) => m.status === "Approved"
          ).length;

          return {
            id: i + 1,
            name: division,
            pending: pendingCount,
            status:
              approvedCount > 0 && pendingCount === 0
                ? "Approved"
                : pendingCount > 0
                ? "Pending"
                : "Rejected",
          };
        });

        setSubmissions(formatted);
      } catch (err) {
        console.error("Error loading data:", err);
        setMessage("❌ Failed to load division data from server.");
      }
    };

    fetchData();
  }, [token]);

  // ✅ Approve Division Data
  const handleApprove = (i) => {
    const updated = [...submissions];
    updated[i].status = "Approved";
    setSubmissions(updated);
    setMessage(`✅ ${updated[i].name} division approved successfully.`);
  };

  // ❌ Reject Division Data
  const handleReject = (i) => {
    const updated = [...submissions];
    updated[i].status = "Rejected";
    setSubmissions(updated);
    setMessage(`❌ ${updated[i].name} division rejected.`);
  };

  // 📤 Submit all approved divisions
  const handleSubmitAll = () => {
    const approved = submissions.filter((s) => s.status === "Approved");

    if (approved.length === 0) {
      setMessage("⚠️ No approved divisions to submit!");
      return;
    }

    // Example API (you can connect this to backend later)
    // await axios.post("http://localhost:5000/api/orgadmin/submit-divisions", approved);

    setMessage(`📤 Submitted ${approved.length} division(s) to Super Admin.`);
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-bold mb-4 text-blue-700">
        📤 Submit Data to Super Admin
      </h1>

      <p className="text-gray-600 mb-6">
        Review and manage data submissions from each division. Approve valid
        submissions, reject invalid ones, and submit the final approved list to
        the Super Admin.
      </p>

      {/* ✅ Message Display */}
      {message && (
        <div
          className={`mb-4 p-3 rounded ${
            message.includes("✅")
              ? "bg-green-100 text-green-700"
              : message.includes("❌")
              ? "bg-red-100 text-red-700"
              : "bg-yellow-100 text-yellow-700"
          }`}
        >
          {message}
        </div>
      )}

      {/* 📊 Summary Section */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="bg-blue-500 text-white p-4 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold">Total Divisions</h3>
          <p className="text-3xl font-bold mt-2">{submissions.length}</p>
        </div>
        <div className="bg-yellow-500 text-white p-4 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold">Pending</h3>
          <p className="text-3xl font-bold mt-2">
            {submissions.filter((s) => s.status === "Pending").length}
          </p>
        </div>
        <div className="bg-green-500 text-white p-4 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold">Approved</h3>
          <p className="text-3xl font-bold mt-2">
            {submissions.filter((s) => s.status === "Approved").length}
          </p>
        </div>
      </div>

      {/* 🧾 Division Table */}
      <table className="w-full border-collapse border bg-white rounded-lg shadow-md">
        <thead>
          <tr className="bg-gray-200 text-left">
            <th className="border px-4 py-2">Division</th>
            <th className="border px-4 py-2">Pending Records</th>
            <th className="border px-4 py-2">Status</th>
            <th className="border px-4 py-2 text-center">Action</th>
          </tr>
        </thead>
        <tbody>
          {submissions.map((s, i) => (
            <tr key={s.id} className="hover:bg-gray-50 transition">
              <td className="border px-4 py-2">{s.name}</td>
              <td className="border px-4 py-2">{s.pending}</td>
              <td className="border px-4 py-2 font-semibold">
                <span
                  className={`px-2 py-1 rounded text-sm ${
                    s.status === "Approved"
                      ? "bg-green-200 text-green-800"
                      : s.status === "Rejected"
                      ? "bg-red-200 text-red-800"
                      : "bg-yellow-200 text-yellow-800"
                  }`}
                >
                  {s.status}
                </span>
              </td>
              <td className="border px-4 py-2 text-center space-x-2">
                {s.status === "Pending" && (
                  <>
                    <button
                      onClick={() => handleApprove(i)}
                      className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700"
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => handleReject(i)}
                      className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                    >
                      Reject
                    </button>
                  </>
                )}
                {s.status === "Approved" && (
                  <span className="text-green-700 font-semibold">✔ Approved</span>
                )}
                {s.status === "Rejected" && (
                  <span className="text-red-700 font-semibold">✖ Rejected</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* 📤 Submit All Button */}
      <div className="mt-6 text-right">
        <button
          onClick={handleSubmitAll}
          className="bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-700 transition"
        >
          Submit Approved Divisions
        </button>
      </div>
    </div>
  );
};

export default SubmitData;

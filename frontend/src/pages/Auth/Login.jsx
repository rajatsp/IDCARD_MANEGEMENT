import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("Admin");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const userRole = localStorage.getItem("role");
    const token = localStorage.getItem("token");
    if (!token || !userRole) return;

    const dash = {
      "super admin": "/superadmin/dashboard",
      "admin": "/admin/dashboard",
      "organization admin": "/orgadmin/dashboard",
      "division user": "/division-user/dashboard",
    }[userRole?.toLowerCase()];

    if (dash) navigate(dash, { replace: true });
  }, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please fill in all required fields.");
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post("http://localhost:5000/api/auth/login", {
        email,
        password,
        role,
      });

      const { token, role: userRole, user } = response.data;

      // ✅ Store complete user info for later use
      localStorage.setItem("token", token);
      localStorage.setItem("role", userRole);
      localStorage.setItem("userId", user?.id || user?._id || "");
      localStorage.setItem("userEmail", user?.email || "");

      const dash = {
        "super admin": "/superadmin/dashboard",
        "admin": "/admin/dashboard",
        "organization admin": "/orgadmin/dashboard",
        "division user": "/division-user/dashboard",
      }[userRole?.toLowerCase()] || "/login";

      navigate(dash, { replace: true });
    } catch (err) {
      console.error("❌ Login error:", err?.response?.data || err.message);
      alert(err.response?.data?.error || "Login failed. Please check credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white shadow-md rounded-xl p-8 w-full max-w-sm">
        <h2 className="text-2xl font-bold text-center mb-6">LOGIN</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border rounded px-3 py-2"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border rounded px-3 py-2"
          />
          <div>
            <label className="text-sm font-semibold mb-1 block">Role</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full border rounded px-3 py-2"
            >
              <option value="Super Admin">Super Admin</option>
              <option value="Admin">Admin</option>
              <option value="Organization Admin">Organization Admin</option>
              <option value="Division User">Division User</option>
            </select>
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
          >
            {loading ? "Logging in..." : "LOG IN"}
          </button>
        </form>
      </div>
    </div>
  );
}

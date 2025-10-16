// src/components/Navbar.jsx
import React from "react";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/login");  // redirect to login after logout
  };

  const role = localStorage.getItem("role");

  return (
    <nav className="bg-blue-600 text-white flex items-center justify-between px-6 py-3">
      <h1 className="text-lg font-bold">ID Card Management System</h1>
      <div className="flex items-center gap-3">
        <span className="bg-white text-blue-600 font-semibold rounded-full px-3 py-1 capitalize">
          {role}
        </span>
        <button
          onClick={handleLogout}
          className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700 transition"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}

import React from "react";
import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Building2,
  Users,
  IdCard,
  BarChart3,
  Settings,
  ClipboardCheck,
} from "lucide-react";

const Sidebar = ({ role }) => {
  const location = useLocation();
  const currentPath = location.pathname;

  // Determine base route prefix dynamically
  const base =
    role === "Super Admin"
      ? "/superadmin"
      : role === "Admin"
      ? "/admin"
      : role === "Organization Admin"
      ? "/orgadmin"
      : role === "Division User"
      ? "/division-user"
      : "";

  // Function to highlight active link
  const linkClass = (path) =>
    `flex items-center gap-2 p-2 rounded-md transition-all duration-200 ${
      currentPath.includes(path)
        ? "bg-blue-600 text-white font-semibold"
        : "text-gray-300 hover:bg-gray-800 hover:text-white"
    }`;

  // Dynamic title
  const getTitle = () => {
    switch (role) {
      case "Super Admin":
        return "SUPER ADMIN HUB";
      case "Admin":
        return "ADMIN HUB";
      case "Organization Admin":
        return "ORG ADMIN HUB";
      case "Division User":
        return "DIVISION HUB";
      default:
        return "ID HUB";
    }
  };

  return (
    <aside className="w-64 bg-gray-900 text-white min-h-screen p-4 shadow-lg">
      <h2 className="text-xl font-bold mb-6">{getTitle()}</h2>

      <ul className="space-y-2">
        {/* ================= Common Dashboard ================= */}
        <li>
          <Link to={`${base}/dashboard`} className={linkClass("/dashboard")}>
            <LayoutDashboard size={18} />
            Dashboard
          </Link>
        </li>

        {/* ================= Super Admin ================= */}
        {role === "Super Admin" && (
          <>
            <li>
              <Link
                to={`${base}/organizations`}
                className={linkClass("/organizations")}
              >
                <Building2 size={18} />
                Organizations
              </Link>
            </li>
            <li>
              <Link to={`${base}/admins`} className={linkClass("/admins")}>
                <Users size={18} />
                Manage Admins
              </Link>
            </li>
            <li>
              <Link to={`${base}/reports`} className={linkClass("/reports")}>
                <BarChart3 size={18} />
                Reports
              </Link>
            </li>
          </>
        )}

        {/* ================= Admin ================= */}
        {role === "Admin" && (
          <>
            <li>
              <Link to={`${base}/reports`} className={linkClass("/reports")}>
                <BarChart3 size={18} />
                Reports
              </Link>
            </li>
          </>
        )}

        {/* ================= Organization Admin ================= */}
        {role === "Organization Admin" && (
          <>
            <li>
              <Link to={`${base}/divisions`} className={linkClass("/divisions")}>
                <Building2 size={18} />
                Divisions
              </Link>
            </li>
            <li>
              <Link to={`${base}/users`} className={linkClass("/users")}>
                <Users size={18} />
                Users
              </Link>
            </li>

            {/* ✅ NEW: Approval Panel Link */}
            <li>
              <Link to={`${base}/members`} className={linkClass("/members")}>
                <ClipboardCheck size={18} />
                Approval Panel
              </Link>
            </li>

            <li>
              <Link to={`${base}/submit`} className={linkClass("/submit")}>
                <IdCard size={18} />
                Submit Data
              </Link>
            </li>
            <li>
              <Link to={`${base}/reports`} className={linkClass("/reports")}>
                <BarChart3 size={18} />
                Reports
              </Link>
            </li>
          </>
        )}

        {/* ================= Division User ================= */}
        {role === "Division User" && (
          <>
            <li>
              <Link to={`${base}/members`} className={linkClass("/members")}>
                <Users size={18} />
                Members
              </Link>
            </li>
            <li>
              <Link to={`${base}/submit`} className={linkClass("/submit")}>
                <IdCard size={18} />
                Submit Data
              </Link>
            </li>
            <li>
              <Link to={`${base}/reports`} className={linkClass("/reports")}>
                <BarChart3 size={18} />
                Reports
              </Link>
            </li>
          </>
        )}

        {/* ================= Common Settings ================= */}
        <li>
          <Link to={`${base}/settings`} className={linkClass("/settings")}>
            <Settings size={18} />
            Settings
          </Link>
        </li>
      </ul>
    </aside>
  );
};

export default Sidebar;

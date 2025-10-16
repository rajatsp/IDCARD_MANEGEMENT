// ✅ src/App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// ================= Components =================
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import ProtectedRoute from "./components/ProtectedRoute";

// ================= Auth =================
import Login from "./pages/Auth/Login";

// ================= Super Admin =================
import SADashboard from "./pages/SuperAdmin/Dashboard";
import ManageOrganizations from "./pages/SuperAdmin/ManageOrganizations";
import ManageAdmins from "./pages/SuperAdmin/ManageAdmins";
import SAReports from "./pages/SuperAdmin/Reports";
import SuperAdminSettings from "./pages/SuperAdmin/Settings";

// ================= Admin =================
import AdminDashboard from "./pages/Admin/Dashboard";
import AdminReports from "./pages/Admin/Reports";
import AdminSettings from "./pages/Admin/Settings";

// ================= Org Admin =================
import OrgDashboard from "./pages/OrgAdmin/Dashboard";
import ManageDivisions from "./pages/OrgAdmin/ManageDivisions";
import ManageUsers from "./pages/OrgAdmin/ManageUsers";
import SubmitDataOrg from "./pages/OrgAdmin/SubmitData";
import OrgAdminReports from "./pages/OrgAdmin/Reports";
import OrgAdminSettings from "./pages/OrgAdmin/Settings";

// ✅ NEW IMPORT for Approval Panel (Members)
import OrgAdminMembers from "./pages/OrgAdmin/OrgAdminMembers"; 

// ================= Division User =================
import DivisionUserDashboard from "./pages/DivisionUser/Dashboard";
import ManageMembers from "./pages/DivisionUser/ManageMembers";
import SubmitDataDiv from "./pages/DivisionUser/SubmitDataDiv";
import DivisionUserReports from "./pages/DivisionUser/Reports";
import DivisionUserSettings from "./pages/DivisionUser/Settings";

// ================= App Component =================
function App() {
  // Retrieve user details from localStorage
  const userRole = localStorage.getItem("role");
  const isLoggedIn = Boolean(localStorage.getItem("token"));

  return (
    <Router>
      {/* ✅ Navbar visible only when logged in */}
      {isLoggedIn && <Navbar />}

      <div className="flex">
        {/* ✅ Sidebar visible only when logged in */}
        {isLoggedIn && <Sidebar role={userRole} />}

        <div className="flex-1 p-4">
          <Routes>
            {/* ---------- Public Routes ---------- */}
            <Route path="/" element={<Login />} />
            <Route path="/login" element={<Login />} />

            {/* ---------- Super Admin Routes ---------- */}
            <Route
              path="/superadmin/dashboard"
              element={
                <ProtectedRoute role="Super Admin">
                  <SADashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/superadmin/organizations"
              element={
                <ProtectedRoute role="Super Admin">
                  <ManageOrganizations />
                </ProtectedRoute>
              }
            />
            <Route
              path="/superadmin/admins"
              element={
                <ProtectedRoute role="Super Admin">
                  <ManageAdmins />
                </ProtectedRoute>
              }
            />
            <Route
              path="/superadmin/reports"
              element={
                <ProtectedRoute role="Super Admin">
                  <SAReports />
                </ProtectedRoute>
              }
            />
            <Route
              path="/superadmin/settings"
              element={
                <ProtectedRoute role="Super Admin">
                  <SuperAdminSettings />
                </ProtectedRoute>
              }
            />

            {/* ---------- Admin Routes ---------- */}
            <Route
              path="/admin/dashboard"
              element={
                <ProtectedRoute role="Admin">
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/reports"
              element={
                <ProtectedRoute role="Admin">
                  <AdminReports />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/settings"
              element={
                <ProtectedRoute role="Admin">
                  <AdminSettings />
                </ProtectedRoute>
              }
            />

            {/* ---------- Organization Admin Routes ---------- */}
            <Route
              path="/orgadmin/dashboard"
              element={
                <ProtectedRoute role="Organization Admin">
                  <OrgDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/orgadmin/divisions"
              element={
                <ProtectedRoute role="Organization Admin">
                  <ManageDivisions />
                </ProtectedRoute>
              }
            />
            <Route
              path="/orgadmin/users"
              element={
                <ProtectedRoute role="Organization Admin">
                  <ManageUsers />
                </ProtectedRoute>
              }
            />
            {/* ✅ New Approval Panel Route */}
            <Route
              path="/orgadmin/members"
              element={
                <ProtectedRoute role="Organization Admin">
                  <OrgAdminMembers />
                </ProtectedRoute>
              }
            />
            <Route
              path="/orgadmin/submit"
              element={
                <ProtectedRoute role="Organization Admin">
                  <SubmitDataOrg />
                </ProtectedRoute>
              }
            />
            <Route
              path="/orgadmin/reports"
              element={
                <ProtectedRoute role="Organization Admin">
                  <OrgAdminReports />
                </ProtectedRoute>
              }
            />
            <Route
              path="/orgadmin/settings"
              element={
                <ProtectedRoute role="Organization Admin">
                  <OrgAdminSettings />
                </ProtectedRoute>
              }
            />

            {/* ---------- Division User Routes ---------- */}
            <Route
              path="/division-user/dashboard"
              element={
                <ProtectedRoute role="Division User">
                  <DivisionUserDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/division-user/members"
              element={
                <ProtectedRoute role="Division User">
                  <ManageMembers />
                </ProtectedRoute>
              }
            />
            <Route
              path="/division-user/submit"
              element={
                <ProtectedRoute role="Division User">
                  <SubmitDataDiv />
                </ProtectedRoute>
              }
            />
            <Route
              path="/division-user/reports"
              element={
                <ProtectedRoute role="Division User">
                  <DivisionUserReports />
                </ProtectedRoute>
              }
            />
            <Route
              path="/division-user/settings"
              element={
                <ProtectedRoute role="Division User">
                  <DivisionUserSettings />
                </ProtectedRoute>
              }
            />

            {/* ---------- Fallback ---------- */}
            <Route path="*" element={<h1>404 - Page Not Found</h1>} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;

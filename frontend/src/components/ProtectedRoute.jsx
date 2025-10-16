// src/components/ProtectedRoute.jsx
import React from "react";
import { Navigate } from "react-router-dom";

/**
 * ProtectedRoute
 * - children: protected page to render
 * - role: exact role string required for this route (e.g. "Super Admin")
 */
const ProtectedRoute = ({ children, role }) => {
  const token = localStorage.getItem("token");
  const userRole = localStorage.getItem("role");

  // not logged in
  if (!token || !userRole) {
    return <Navigate to="/login" replace />;
  }

  // If a required role is provided and it doesn't match the stored user role,
  // redirect the user to *their* correct dashboard (prevent loop).
  if (role && userRole !== role) {
    // Map readable role to their dashboard path
    const dashboardFor = {
      "Super Admin": "/superadmin/dashboard",
      "Admin": "/admin/dashboard",
      "Organization Admin": "/orgadmin/dashboard",
      "Division User": "/division-user/dashboard",
    };

    const target = dashboardFor[userRole] || "/login";
    // If they are already on the target, render children, otherwise redirect.
    if (target === window.location.pathname) {
      // already at their own dashboard (avoid redirection loop)
      return children;
    }
    return <Navigate to={target} replace />;
  }

  return children;
};

export default ProtectedRoute;


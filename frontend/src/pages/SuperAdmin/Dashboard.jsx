// ✅ src/pages/SuperAdmin/Dashboard.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import DashboardCard from "../../components/DashboardCard";
import { Building2, Users, FileText, IdCard } from "lucide-react";

const SuperAdminDashboard = () => {
  const [stats, setStats] = useState({
    totalOrganizations: 0,
    totalAdmins: 0,
    totalMembers: 0,
    pendingIdCards: 0,
    reportsGenerated: 0,
  });

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/superadmin/dashboard");
        if (response.data) {
          setStats(response.data);
        } else {
          // fallback mock data
          setStats({
            totalOrganizations: 5,
            totalAdmins: 10,
            totalMembers: 420,
            pendingIdCards: 12,
            reportsGenerated: 34,
          });
        }
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
        // fallback mock data (for frontend testing)
        setStats({
          totalOrganizations: 5,
          totalAdmins: 10,
          totalMembers: 420,
          pendingIdCards: 12,
          reportsGenerated: 34,
        });
      }
    };

    fetchDashboardData();
  }, []);

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-bold mb-6 text-blue-700">Super Admin Dashboard 🏢</h1>
      <p className="text-gray-600 mb-8">
        Overview of all organizations, admins, members, and ID card generation activity.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <DashboardCard
          title="Total Organizations"
          value={stats.totalOrganizations}
          change="+12% increase"
          changeType="up"
          icon={<Building2 className="text-indigo-500 w-6 h-6" />}
        />

        <DashboardCard
          title="Total Admins"
          value={stats.totalAdmins}
          change="+5% increase"
          changeType="up"
          icon={<Users className="text-green-500 w-6 h-6" />}
        />

        <DashboardCard
          title="Total Members"
          value={stats.totalMembers}
          change="+9% increase"
          changeType="up"
          icon={<Users className="text-blue-500 w-6 h-6" />}
        />

        <DashboardCard
          title="Pending ID Cards"
          value={stats.pendingIdCards}
          change="-2% decrease"
          changeType="down"
          icon={<IdCard className="text-yellow-500 w-6 h-6" />}
        />

        <DashboardCard
          title="Reports Generated"
          value={stats.reportsGenerated}
          change="+4% increase"
          changeType="up"
          icon={<FileText className="text-amber-500 w-6 h-6" />}
        />
      </div>
    </div>
  );
};

export default SuperAdminDashboard;

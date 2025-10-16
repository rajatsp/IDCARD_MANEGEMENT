import React, { useEffect, useState } from "react";
import axios from "axios";
import { Building2, Users, IdCard, FileDown } from "lucide-react";
import DashboardCard from "../../components/DashboardCard";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement, Tooltip, Legend);

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    organizations: 0,
    totalUsers: 0,
    idCardsGenerated: 0,
    monthlyData: [],
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/admin/dashboard-stats")
      .then((res) => {
        setStats(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching dashboard stats:", err);
        setLoading(false);
      });
  }, []);

  const handleDownloadReport = () => {
    const csv = [
      ["Organizations", "Total Users", "ID Cards Generated"],
      [stats.organizations, stats.totalUsers, stats.idCardsGenerated],
    ]
      .map((row) => row.join(","))
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "admin_dashboard_report.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (loading) {
    return <div className="p-6 text-gray-600">Loading dashboard data...</div>;
  }

  const data = {
    labels: ["Apr", "May", "Jun", "Jul", "Aug", "Sep"],
    datasets: [
      {
        label: "ID Cards Generated",
        data: stats.monthlyData,
        borderColor: "rgba(59,130,246,1)",
        backgroundColor: "rgba(59,130,246,0.1)",
        tension: 0.3,
        fill: true,
      },
    ],
  };

  return (
    <div className="p-6 min-h-screen bg-gray-50">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Admin Dashboard</h1>
        <p className="text-gray-600 mt-1">
          Overview of organizations, users, and ID card generation (View-Only Access)
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <DashboardCard
          title="Total Organizations"
          value={stats.organizations}
          icon={<Building2 />}
          bgColor="bg-indigo-500"
        />
        <DashboardCard
          title="Total Users"
          value={stats.totalUsers}
          icon={<Users />}
          bgColor="bg-green-500"
        />
        <DashboardCard
          title="ID Cards Generated"
          value={stats.idCardsGenerated}
          icon={<IdCard />}
          bgColor="bg-amber-500"
        />
      </div>

      {/* Chart Section */}
      <div className="bg-white shadow-md rounded-xl p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
            📊 System Overview
          </h2>
          <button
            onClick={handleDownloadReport}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition"
          >
            <FileDown className="w-4 h-4" />
            Download Report
          </button>
        </div>

        <div className="w-full overflow-x-auto">
          <Line data={data} />
        </div>

        <p className="text-gray-600 mt-4">
          This chart shows the number of ID cards generated across all organizations
          in the last 6 months.
        </p>
      </div>
    </div>
  );
}

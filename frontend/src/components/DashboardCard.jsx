import React from "react";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";

const DashboardCard = ({
  title = "Untitled",
  value = 0,
  change = "",
  changeType = "up",
  icon = null,
}) => {
  // Prevent error: use optional chaining + default
  const isUp = changeType?.toLowerCase().startsWith("up");

  return (
    <div className="bg-white p-6 rounded-2xl shadow-md flex justify-between items-center hover:shadow-lg transition">
      <div>
        <h3 className="text-gray-500 text-sm font-medium mb-2">{title}</h3>
        <p className="text-2xl font-bold text-gray-800">{value?.toLocaleString()}</p>

        <p
          className={`text-sm font-medium mt-1 flex items-center gap-1 ${
            isUp ? "text-green-600" : "text-red-600"
          }`}
        >
          {isUp ? (
            <ArrowUpRight className="w-4 h-4" />
          ) : (
            <ArrowDownRight className="w-4 h-4" />
          )}
          {change}
        </p>
      </div>

      <div className="p-3 bg-gray-100 rounded-full">{icon}</div>
    </div>
  );
};

export default DashboardCard;

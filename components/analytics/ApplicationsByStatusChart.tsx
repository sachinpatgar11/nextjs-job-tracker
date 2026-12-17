"use client";

import {
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

import { useApplicationStore } from "@/store/applicationStore";
import type { ApplicationStatus } from "@/data/applications";

const statusColors: Record<ApplicationStatus, string> = {
  Applied: "#3b82f6",
  Interview: "#a855f7",
  Offer: "#22c55e",
  Rejected: "#ef4444",
};

const statuses: ApplicationStatus[] = [
  "Applied",
  "Interview",
  "Offer",
  "Rejected",
];

export default function ApplicationsByStatusChart() {
  const applications = useApplicationStore((state) => state.applications);

  const chartData = statuses.map((status) => ({
    status,
    count: applications.filter((application) => application.status === status)
      .length,
  }));

  const totalApplications = applications.length;

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-950">
      <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
        Applications by Status
      </h2>

      <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
        Distribution of your job applications.
      </p>

      {totalApplications === 0 ? (
        <div className="flex h-72 items-center justify-center text-sm text-gray-500 dark:text-gray-400">
          No application data available.
        </div>
      ) : (
        <div className="mt-4 h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                dataKey="count"
                nameKey="status"
                cx="50%"
                cy="50%"
                outerRadius={95}
                paddingAngle={3}
                label
              >
                {chartData.map((entry) => (
                  <Cell key={entry.status} fill={statusColors[entry.status]} />
                ))}
              </Pie>

              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}

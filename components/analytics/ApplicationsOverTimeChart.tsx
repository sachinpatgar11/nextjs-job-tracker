"use client";

import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { useApplicationStore } from "@/store/applicationStore";

export default function ApplicationsOverTimeChart() {
  const applications = useApplicationStore((state) => state.applications);

  const groupedApplications = applications.reduce<Record<string, number>>(
    (result, application) => {
      const date = application.appliedDate;

      if (!date) return result;

      result[date] = (result[date] || 0) + 1;

      return result;
    },
    {},
  );

  const chartData = Object.entries(groupedApplications)
    .sort(([dateA], [dateB]) => dateA.localeCompare(dateB))
    .map(([date, count]) => ({
      date,
      count,
    }));

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-950">
      <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
        Applications Over Time
      </h2>

      <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
        Track your application activity by date.
      </p>

      {chartData.length === 0 ? (
        <div className="flex h-72 items-center justify-center text-sm text-gray-500 dark:text-gray-400">
          No application data available.
        </div>
      ) : (
        <div className="mt-4 h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#9ca3af"
                opacity={0.3}
              />

              <XAxis dataKey="date" tick={{ fontSize: 12 }} />

              <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />

              <Tooltip />

              <Line
                type="monotone"
                dataKey="count"
                name="Applications"
                stroke="#3b82f6"
                strokeWidth={3}
                dot={{ r: 5 }}
                activeDot={{ r: 7 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}

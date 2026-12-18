"use client";

import { CalendarCheck, Trophy, XCircle } from "lucide-react";

import { useApplicationStore } from "@/store/applicationStore";

export default function ConversionStats() {
  const applications = useApplicationStore((state) => state.applications);

  const totalApplications = applications.length;

  const interviewCount = applications.filter(
    (application) => application.status === "Interview",
  ).length;

  const offerCount = applications.filter(
    (application) => application.status === "Offer",
  ).length;

  const rejectionCount = applications.filter(
    (application) => application.status === "Rejected",
  ).length;

  const getPercentage = (count: number) => {
    if (totalApplications === 0) return 0;

    return Math.round((count / totalApplications) * 100);
  };

  const statistics = [
    {
      title: "Interview Rate",
      count: interviewCount,
      percentage: getPercentage(interviewCount),
      icon: CalendarCheck,
      color:
        "text-purple-600 bg-purple-50 dark:bg-purple-500/10 dark:text-purple-400",
    },
    {
      title: "Offer Rate",
      count: offerCount,
      percentage: getPercentage(offerCount),
      icon: Trophy,
      color:
        "text-green-600 bg-green-50 dark:bg-green-500/10 dark:text-green-400",
    },
    {
      title: "Rejection Rate",
      count: rejectionCount,
      percentage: getPercentage(rejectionCount),
      icon: XCircle,
      color: "text-red-600 bg-red-50 dark:bg-red-500/10 dark:text-red-400",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {statistics.map((stat) => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.title}
            className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-950"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                {stat.title}
              </p>

              <div className={`rounded-lg p-2 ${stat.color}`}>
                <Icon size={20} />
              </div>
            </div>

            <h2 className="mt-4 text-3xl font-bold text-gray-900 dark:text-white">
              {stat.percentage}%
            </h2>

            <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
              {stat.count} out of {totalApplications} applications
            </p>
          </div>
        );
      })}
    </div>
  );
}

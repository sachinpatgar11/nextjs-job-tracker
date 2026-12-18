"use client";

import { useMemo, useState } from "react";

import ApplicationsByStatusChart from "@/components/analytics/ApplicationsByStatusChart";
import ApplicationsOverTimeChart from "@/components/analytics/ApplicationsOverTimeChart";
import ConversionStats from "@/components/analytics/ConversionStats";
import AnalyticsDateFilter, {
  type DateRange,
} from "@/components/analytics/AnalyticsDateFilter";

import { useApplicationStore } from "@/store/applicationStore";
import { filterApplicationsByDate } from "@/components/analytics/analyticsUtils";

export default function AnalyticsPage() {
  const [dateRange, setDateRange] = useState<DateRange>("all");

  const applications = useApplicationStore((state) => state.applications);

  const filteredApplications = useMemo(
    () => filterApplicationsByDate(applications, dateRange),
    [applications, dateRange],
  );

  return (
    <section>
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Analytics
          </h1>

          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            Understand your job application progress and performance.
          </p>
        </div>

        <AnalyticsDateFilter value={dateRange} onChange={setDateRange} />
      </div>

      <ConversionStats applications={filteredApplications} />

      <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-2">
        <ApplicationsByStatusChart applications={filteredApplications} />
        <ApplicationsOverTimeChart applications={filteredApplications} />
      </div>
    </section>
  );
}

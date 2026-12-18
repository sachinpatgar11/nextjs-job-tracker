import type { Application } from "@/data/applications";
import type { DateRange } from "./AnalyticsDateFilter";

export function filterApplicationsByDate(
  applications: Application[],
  dateRange: DateRange,
): Application[] {
  if (dateRange === "all") {
    return applications;
  }

  const days = Number(dateRange);

  const today = new Date();
  today.setHours(23, 59, 59, 999);

  const startDate = new Date();
  startDate.setHours(0, 0, 0, 0);
  startDate.setDate(startDate.getDate() - (days - 1));

  return applications.filter((application) => {
    if (!application.appliedDate) return false;

    const appliedDate = new Date(`${application.appliedDate}T00:00:00`);

    return appliedDate >= startDate && appliedDate <= today;
  });
}

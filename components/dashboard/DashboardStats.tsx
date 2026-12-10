"use client";

import {
  BriefcaseBusiness,
  CalendarCheck,
  Trophy,
  XCircle,
} from "lucide-react";

import StatsCard from "@/components/dashboard/StatsCard";
import { useApplicationStore } from "@/store/applicationStore";

export default function DashboardStats() {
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

  const statistics = [
    {
      title: "Total Applications",
      value: totalApplications,
      icon: BriefcaseBusiness,
      description: "Applications submitted so far",
    },
    {
      title: "Interviews",
      value: interviewCount,
      icon: CalendarCheck,
      description: "Interviews scheduled",
    },
    {
      title: "Offers",
      value: offerCount,
      icon: Trophy,
      description: "Offers received",
    },
    {
      title: "Rejections",
      value: rejectionCount,
      icon: XCircle,
      description: "Applications rejected",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
      {statistics.map((stat) => (
        <StatsCard
          key={stat.title}
          title={stat.title}
          value={stat.value}
          icon={stat.icon}
          description={stat.description}
        />
      ))}
    </div>
  );
}

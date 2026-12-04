import StatsCard from "@/components/dashboard/StatsCard";
import RecentApplications from "@/components/dashboard/RecentApplications";
import {
  BriefcaseBusiness,
  CalendarCheck,
  Trophy,
  XCircle,
} from "lucide-react";

const statistics = [
  {
    title: "Total Applications",
    value: 24,
    icon: BriefcaseBusiness,
    description: "Applications submitted so far",
  },
  {
    title: "Interviews",
    value: 8,
    icon: CalendarCheck,
    description: "Interviews scheduled",
  },
  {
    title: "Offers",
    value: 3,
    icon: Trophy,
    description: "Offers received",
  },
  {
    title: "Rejections",
    value: 5,
    icon: XCircle,
    description: "Applications rejected",
  },
];

export default function DashboardPage() {
  return (
    <section>
      {/* Page heading */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Dashboard Overview
        </h1>

        <p className="mt-2 text-gray-500 dark:text-gray-400">
          Your job application activity will appear here.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {statistics.map((card) => (
          <StatsCard
            key={card.title}
            title={card.title}
            value={card.value}
            icon={card.icon}
            description={card.description}
          />
        ))}
      </div>
      <RecentApplications />
    </section>
  );
}

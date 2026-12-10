import DashboardStats from "@/components/dashboard/DashboardStats";
import RecentApplications from "@/components/dashboard/RecentApplications";

export default function DashboardPage() {
  return (
    <section>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Dashboard Overview
        </h1>

        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
          Track your job search progress and application activity.
        </p>
      </div>

      <DashboardStats />

      <RecentApplications />
    </section>
  );
}

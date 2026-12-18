import ApplicationsByStatusChart from "@/components/analytics/ApplicationsByStatusChart";
import ApplicationsOverTimeChart from "@/components/analytics/ApplicationsOverTimeChart";
import ConversionStats from "@/components/analytics/ConversionStats";

export default function AnalyticsPage() {
  return (
    <section>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Analytics
        </h1>

        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
          Understand your job application progress and performance.
        </p>
      </div>

      <ConversionStats />

      <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-2">
        <ApplicationsByStatusChart />
        <ApplicationsOverTimeChart />
      </div>
    </section>
  );
}

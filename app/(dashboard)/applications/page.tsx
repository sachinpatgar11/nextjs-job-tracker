import { Plus } from "lucide-react";
import ApplicationsTable from "@/components/applications/ApplicationsTable";

export default function ApplicationsPage() {
  return (
    <section>
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Applications
          </h1>

          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            Manage and track all your job applications.
          </p>
        </div>
      </div>

      <ApplicationsTable />
    </section>
  );
}

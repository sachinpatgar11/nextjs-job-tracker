import { Suspense } from "react";

import ApplicationDetails from "@/components/applications/ApplicationDetails";

export default function ApplicationDetailsPage() {
  return (
    <Suspense
      fallback={
        <div className="p-6 text-sm text-gray-500 dark:text-gray-400">
          Loading application details...
        </div>
      }
    >
      <ApplicationDetails />
    </Suspense>
  );
}

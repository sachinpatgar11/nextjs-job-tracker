"use client";

import Link from "next/link";
import { useApplicationStore } from "@/store/applicationStore";
import type { ApplicationStatus } from "@/data/applications";

const columns: {
  title: ApplicationStatus;
  color: string;
}[] = [
  { title: "Applied", color: "border-blue-500" },
  { title: "Interview", color: "border-purple-500" },
  { title: "Offer", color: "border-green-500" },
  { title: "Rejected", color: "border-red-500" },
];

export default function KanbanBoard() {
  const applications = useApplicationStore((state) => state.applications);

  const updateApplication = useApplicationStore(
    (state) => state.updateApplication,
  );

  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
      {columns.map((column) => {
        const columnApplications = applications.filter(
          (application) => application.status === column.title,
        );

        return (
          <div
            key={column.title}
            className={`rounded-xl border border-gray-200 border-t-4 ${column.color} bg-gray-50 p-4 dark:border-gray-800 dark:bg-gray-900`}
          >
            {/* Column Header */}
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-semibold text-gray-900 dark:text-white">
                {column.title}
              </h2>

              <span className="rounded-full bg-gray-200 px-2.5 py-1 text-xs font-medium text-gray-700 dark:bg-gray-800 dark:text-gray-300">
                {columnApplications.length}
              </span>
            </div>

            {/* Application Cards */}
            <div className="space-y-3">
              {columnApplications.length === 0 ? (
                <p className="rounded-lg border border-dashed border-gray-300 p-4 text-center text-sm text-gray-500 dark:border-gray-700">
                  No applications
                </p>
              ) : (
                columnApplications.map((application) => (
                  <div
                    key={application.id}
                    className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-800 dark:bg-gray-950"
                  >
                    <Link
                      href={`/applications/${application.id}`}
                      className="font-medium text-blue-600 hover:underline dark:text-blue-400"
                    >
                      {application.company}
                    </Link>

                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                      {application.position}
                    </p>

                    <p className="mt-3 text-xs text-gray-400 dark:text-gray-500">
                      {application.appliedDate
                        ? new Date(application.appliedDate).toLocaleDateString(
                            "en-IN",
                          )
                        : "Date not provided"}
                    </p>

                    {/* Update Application Status */}
                    <select
                      value={application.status}
                      onChange={(event) =>
                        updateApplication(application.id, {
                          status: event.target.value as ApplicationStatus,
                        })
                      }
                      aria-label={`Change status for ${application.company}`}
                      className="mt-3 w-full cursor-pointer rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 outline-none focus:ring-2 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200"
                    >
                      {columns.map((statusColumn) => (
                        <option
                          key={statusColumn.title}
                          value={statusColumn.title}
                        >
                          {statusColumn.title}
                        </option>
                      ))}
                    </select>
                  </div>
                ))
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

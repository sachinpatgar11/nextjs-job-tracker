"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, Pencil } from "lucide-react";

import type { Application } from "@/data/applications";
import { useApplicationStore } from "@/store/applicationStore";
import AddApplicationModal from "./AddApplicationModal";

export default function ApplicationDetails() {
  const params = useParams<{ id: string }>();
  const router = useRouter();

  const [isModalOpen, setIsModalOpen] = useState(false);

  const application = useApplicationStore((state) =>
    state.applications.find((item) => item.id === Number(params.id)),
  );

  const updateApplication = useApplicationStore(
    (state) => state.updateApplication,
  );

  if (!application) {
    return (
      <section>
        <h1 className="text-xl font-semibold text-gray-900 dark:text-white">
          Application not found
        </h1>

        <button
          type="button"
          onClick={() => router.push("/applications")}
          className="mt-4 cursor-pointer text-sm font-medium text-blue-600 hover:underline dark:text-blue-400"
        >
          Back to Applications
        </button>
      </section>
    );
  }

  const handleUpdateApplication = (updatedData: Omit<Application, "id">) => {
    updateApplication(application.id, updatedData);
    setIsModalOpen(false);
  };

  return (
    <section>
      <button
        type="button"
        onClick={() => router.back()}
        className="mb-6 flex cursor-pointer items-center gap-2 text-sm font-medium text-gray-600 hover:text-blue-600 dark:text-gray-300"
      >
        <ArrowLeft size={18} />
        Back
      </button>

      <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-950">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              {application.company}
            </h1>

            <p className="mt-2 text-gray-500 dark:text-gray-400">
              {application.position}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
          >
            <Pencil size={16} />
            Edit Application
          </button>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Application Status
            </p>
            <p className="mt-1 font-medium text-gray-900 dark:text-white">
              {application.status}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Applied Date
            </p>
            <p className="mt-1 font-medium text-gray-900 dark:text-white">
              {application.appliedDate
                ? new Date(application.appliedDate).toLocaleDateString("en-IN")
                : "Not provided"}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Job Location
            </p>
            <p className="mt-1 font-medium text-gray-900 dark:text-white">
              {application.location ?? "Not provided"}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Employment Type
            </p>
            <p className="mt-1 font-medium text-gray-900 dark:text-white">
              {application.employmentType ?? "Not provided"}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Salary Range
            </p>
            <p className="mt-1 font-medium text-gray-900 dark:text-white">
              {application.salaryRange ?? "Not provided"}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Job Posting
            </p>

            {application.jobUrl ? (
              <a
                href={application.jobUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-block cursor-pointer font-medium text-blue-600 hover:underline dark:text-blue-400"
              >
                View Job Posting
              </a>
            ) : (
              <p className="mt-1 font-medium text-gray-900 dark:text-white">
                Not provided
              </p>
            )}
          </div>

          <div className="sm:col-span-2">
            <p className="text-sm text-gray-500 dark:text-gray-400">Notes</p>
            <p className="mt-1 whitespace-pre-wrap font-medium text-gray-900 dark:text-white">
              {application.notes ?? "Not provided"}
            </p>
          </div>
        </div>
      </div>

      <AddApplicationModal
        isOpen={isModalOpen}
        application={application}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleUpdateApplication}
      />
    </section>
  );
}

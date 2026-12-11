"use client";

import { useParams, useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { useApplicationStore } from "@/store/applicationStore";

export default function ApplicationDetails() {
  const params = useParams<{ id: string }>();
  const router = useRouter();

  const application = useApplicationStore((state) =>
    state.applications.find((item) => item.id === Number(params.id)),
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
          className="mt-4 text-sm font-medium text-blue-600 hover:underline"
        >
          Back to Applications
        </button>
      </section>
    );
  }

  return (
    <section>
      <button
        type="button"
        onClick={() => router.back()}
        className="mb-6 flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-blue-600 dark:text-gray-300"
      >
        <ArrowLeft size={18} />
        Back
      </button>

      <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-950">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          {application.company}
        </h1>

        <p className="mt-2 text-gray-500 dark:text-gray-400">
          {application.position}
        </p>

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
              {new Date(application.appliedDate).toLocaleDateString("en-IN")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

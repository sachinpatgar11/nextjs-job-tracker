import { CalendarDays, ExternalLink } from "lucide-react";

type ApplicationStatus = "Applied" | "Interview" | "Offer" | "Rejected";

interface Application {
  id: number;
  company: string;
  position: string;
  status: ApplicationStatus;
  appliedDate: string;
}

const applications: Application[] = [
  {
    id: 1,
    company: "Google",
    position: "Frontend Developer",
    status: "Interview",
    appliedDate: "2026-12-01",
  },
  {
    id: 2,
    company: "Microsoft",
    position: "React Developer",
    status: "Applied",
    appliedDate: "2026-11-28",
  },
  {
    id: 3,
    company: "Amazon",
    position: "UI Engineer",
    status: "Rejected",
    appliedDate: "2026-11-25",
  },
  {
    id: 4,
    company: "Adobe",
    position: "Senior Frontend Developer",
    status: "Offer",
    appliedDate: "2026-11-22",
  },
];

const statusStyles: Record<ApplicationStatus, string> = {
  Applied: "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400",
  Interview:
    "bg-purple-50 text-purple-700 dark:bg-purple-500/10 dark:text-purple-400",
  Offer: "bg-green-50 text-green-700 dark:bg-green-500/10 dark:text-green-400",
  Rejected: "bg-red-50 text-red-700 dark:bg-red-500/10 dark:text-red-400",
};

export default function RecentApplications() {
  return (
    <>
      <section className="mt-8 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-950">
        <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4 dark:border-gray-800">
          <div>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              Recent Applications
            </h2>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Your latest job application activity
            </p>
          </div>
          <button
            type="button"
            className="flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400"
          >
            View all
            <ExternalLink size={16} />
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-162.5 text-left">
            <thead className="bg-gray-50 text-xs uppercase tracking-wider text-gray-500 dark:bg-gray-900 ark:text-gray-400">
              <tr>
                <th scope="col" className="px-5 py-4 font-semibold">
                  Company
                </th>
                <th scope="col" className="px-5 py-4 font-semibold">
                  Position
                </th>
                <th scope="col" className="px-5 py-4 font-semibold">
                  Status
                </th>
                <th scope="col" className="px-5 py-4 font-semibold">
                  Applied Date
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
              {applications.map((application) => (
                <tr
                  key={application.id}
                  className="transition-colors hover:bg-gray-50 dark:hover:bg-gray-900/60"
                >
                  <td className="whitespace-nowrap px-5 py-4">
                    <span className="font-medium text-gray-900 dark:text-white">
                      {application.company}
                    </span>
                  </td>

                  <td className="whitespace-nowrap px-5 py-4 text-sm text-gray-600 dark:text-gray-300">
                    {application.position}
                  </td>

                  <td className="whitespace-nowrap px-5 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${statusStyles[application.status]}`}
                    >
                      {application.status}
                    </span>
                  </td>

                  <td className="whitespace-nowrap px-5 py-4 text-sm text-gray-500 dark:text-gray-400">
                    <span className="flex items-center gap-2">
                      <CalendarDays size={15} />
                      {new Date(
                        `${application.appliedDate}T00:00:00`,
                      ).toLocaleDateString("en-IN", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}

"use client";

import { useState, useEffect } from "react";
import { CalendarDays, Plus, Search } from "lucide-react";

import {
  applications as initialApplications,
  type Application,
  type ApplicationStatus,
} from "@/data/applications";

import AddApplicationModal from "./AddApplicationModal";

const statusStyles: Record<ApplicationStatus, string> = {
  Applied: "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400",
  Interview:
    "bg-purple-50 text-purple-700 dark:bg-purple-500/10 dark:text-purple-400",
  Offer: "bg-green-50 text-green-700 dark:bg-green-500/10 dark:text-green-400",
  Rejected: "bg-red-50 text-red-700 dark:bg-red-500/10 dark:text-red-400",
};

export default function ApplicationsTable() {
  const [applicationList, setApplicationList] =
    useState<Application[]>(initialApplications);

  const [hasLoaded, setHasLoaded] = useState(false);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [sortBy, setSortBy] = useState("newest");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleAddApplication = (newApplication: Omit<Application, "id">) => {
    const application: Application = {
      id: Date.now(),
      ...newApplication,
    };

    setApplicationList((previousApplications) => [
      application,
      ...previousApplications,
    ]);

    setIsModalOpen(false);
  };

  const filteredApplications = applicationList
    .filter((application) => {
      const searchValue = searchTerm.toLowerCase().trim();

      const matchesSearch =
        application.company.toLowerCase().includes(searchValue) ||
        application.position.toLowerCase().includes(searchValue);

      const matchesStatus =
        selectedStatus === "All" || application.status === selectedStatus;

      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "company-asc":
          return a.company.localeCompare(b.company);

        case "company-desc":
          return b.company.localeCompare(a.company);

        case "oldest":
          return (
            new Date(a.appliedDate).getTime() -
            new Date(b.appliedDate).getTime()
          );

        case "newest":
        default:
          return (
            new Date(b.appliedDate).getTime() -
            new Date(a.appliedDate).getTime()
          );
      }
    });

  // Load applications from Local Storage
  useEffect(() => {
    const savedApplications = localStorage.getItem("applications");

    if (savedApplications) {
      setApplicationList(JSON.parse(savedApplications));
    }

    setHasLoaded(true);
  }, []);

  // Save applications to Local Storage
  useEffect(() => {
    if (!hasLoaded) return;

    localStorage.setItem("applications", JSON.stringify(applicationList));
  }, [applicationList, hasLoaded]);

  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-950">
      {/* Add Application Action */}
      <div className="flex justify-end border-b border-gray-200 p-4 dark:border-gray-800">
        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
        >
          <Plus size={18} />
          Add Application
        </button>
      </div>

      {/* Search and Filters */}
      <div className="flex w-full flex-col gap-3 border-b border-gray-200 bg-gray-50/70 p-4 dark:border-gray-800 dark:bg-gray-900/40 sm:flex-row sm:items-center sm:justify-between sm:p-5">
        {/* Search */}
        <div className="relative w-full sm:max-w-md sm:flex-1">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            type="text"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Search company or position..."
            aria-label="Search applications by company or position"
            className="w-full rounded-lg border border-gray-200 bg-white py-2.5 pl-10 pr-4 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-gray-700 dark:bg-gray-950 dark:text-white"
          />
        </div>

        {/* Filters */}
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
          <select
            value={selectedStatus}
            onChange={(event) => setSelectedStatus(event.target.value)}
            aria-label="Filter applications by status"
            className="rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-700 outline-none transition focus:border-blue-500 dark:border-gray-700 dark:bg-gray-950 dark:text-gray-300 sm:min-w-40"
          >
            <option value="All">All Statuses</option>
            <option value="Applied">Applied</option>
            <option value="Interview">Interview</option>
            <option value="Offer">Offer</option>
            <option value="Rejected">Rejected</option>
          </select>

          <select
            value={sortBy}
            onChange={(event) => setSortBy(event.target.value)}
            aria-label="Sort applications"
            className="rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-700 outline-none transition focus:border-blue-500 dark:border-gray-700 dark:bg-gray-950 dark:text-gray-300 sm:min-w-44"
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="company-asc">Company: A to Z</option>
            <option value="company-desc">Company: Z to A</option>
          </select>
        </div>
      </div>

      {/* Application Count */}
      <div className="flex items-center justify-between px-5 py-3">
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Showing{" "}
          <span className="font-semibold text-gray-900 dark:text-white">
            {filteredApplications.length}
          </span>{" "}
          of{" "}
          <span className="font-semibold text-gray-900 dark:text-white">
            {applicationList.length}
          </span>{" "}
          applications
        </p>
      </div>

      {/* Applications Table */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-175 text-left">
          <thead className="border-y border-gray-200 bg-gray-50 dark:border-gray-800 dark:bg-gray-900/40">
            <tr>
              <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                Company
              </th>
              <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                Position
              </th>
              <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                Status
              </th>
              <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                Applied Date
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
            {filteredApplications.length > 0 ? (
              filteredApplications.map((application) => (
                <tr
                  key={application.id}
                  className="transition hover:bg-gray-50 dark:hover:bg-gray-900/40"
                >
                  <td className="px-5 py-4 text-sm font-medium text-gray-900 dark:text-white">
                    {application.company}
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-600 dark:text-gray-300">
                    {application.position}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${statusStyles[application.status]}`}
                    >
                      {application.status}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                      <CalendarDays size={15} />
                      {new Date(application.appliedDate).toLocaleDateString(
                        "en-IN",
                      )}
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={4}
                  className="px-5 py-12 text-center text-sm text-gray-500 dark:text-gray-400"
                >
                  No applications found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Add Application Modal */}
      <AddApplicationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleAddApplication}
      />
    </div>
  );
}

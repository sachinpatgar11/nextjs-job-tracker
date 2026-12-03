"use client";

import { Search, Bell, ChevronDown, UserRound } from "lucide-react";

export default function Header() {
  return (
    <header className="flex h-20 items-center justify-between border-b border-gray-200 bg-white px-8 dark:border-gray-800 dark:bg-gray-950">
      {/* Page information */}
      <div>
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
          Dashboard
        </h2>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Welcome back! Here's your job search overview.
        </p>
      </div>

      {/* Right section */}
      <div className="flex items-center gap-5">
        {/* Search */}
        <div className="relative hidden md:block">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            type="search"
            placeholder="Search application...."
            aria-label="Search applications"
            className="w-64 rounded-lg border border-gray-200 bg-gray-50 py-2.5 pl-10 pr-4 text-sm text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 dark:border-gray-800 dark:bg-gray-900 dark:text-white dark:placeholder-gray-500"
          />
        </div>
        {/* Notifications */}
        <button
          type="button"
          aria-label="Notifications"
          className="relative rounded-lg p-2 text-gray-500 transition hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-900"
        >
          <Bell size={21} />

          <span
            aria-hidden="true"
            className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-red-500"
          />
        </button>
        {/* User profile */}
        <div className="flex items-center gap-3 border-l border-gray-200 pl-5 dark:border-gray-800">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
            <UserRound size={21} />
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-gray-900 dark:text-white">
              Abc Xyz
            </p>

            <p className="text-xs text-gray-500 dark:text-gray-400">
              Job Seeker
            </p>
          </div>
          <button
            type="button"
            aria-label="Open profile menu"
            className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
          >
            <ChevronDown size={18} />
          </button>
        </div>
      </div>
    </header>
  );
}

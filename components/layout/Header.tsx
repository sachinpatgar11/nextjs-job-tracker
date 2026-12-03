"use client";

import { Search, Bell, ChevronDown, UserRound, Menu } from "lucide-react";

import type { RefObject } from "react";

interface HeaderProps {
  onMenuClick: () => void;
  menuButtonRef: RefObject<HTMLButtonElement | null>;
}

export default function Header({ onMenuClick, menuButtonRef }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 flex h-20 shrink-0 items-center justify-between border-b border-gray-200 bg-white px-4 dark:border-gray-800 dark:bg-gray-950 md:px-8">
      {/* Left section */}
      <div className="flex items-center gap-3">
        {/* Mobile menu button */}
        <button
          type="button"
          ref={menuButtonRef}
          onClick={onMenuClick}
          aria-label="Open navigation menu"
          aria-controls="dashboard-sidebar"
          className="rounded-lg p-2 text-gray-600 transition hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-900 md:hidden"
        >
          <Menu size={22} />
        </button>

        <div>
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white md:text-xl">
            Dashboard
          </h2>

          <p className="mt-1 hidden text-sm text-gray-500 dark:text-gray-400 sm:block">
            Welcome back! Here's your job search overview.
          </p>
        </div>
      </div>

      {/* Right section */}
      <div className="flex items-center gap-3 md:gap-5">
        {/* Search */}
        <div className="relative hidden md:block">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            type="search"
            placeholder="Search applications..."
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
        <div className="flex items-center gap-2 border-l border-gray-200 pl-3 dark:border-gray-800 md:gap-3 md:pl-5">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
            <UserRound size={20} />
          </div>

          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-gray-900 dark:text-white">
              John Doe
            </p>

            <p className="text-xs text-gray-500 dark:text-gray-400">
              Job Seeker
            </p>
          </div>

          <button
            type="button"
            aria-label="Open profile menu"
            className="hidden text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 sm:block"
          >
            <ChevronDown size={18} />
          </button>
        </div>
      </div>
    </header>
  );
}

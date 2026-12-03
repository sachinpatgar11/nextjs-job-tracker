"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

import {
  LayoutDashboard,
  BriefcaseBusiness,
  ChartNoAxesCombined,
  Settings,
  Sun,
  Moon,
  Briefcase,
} from "lucide-react";

const navigationItems = [
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Applications",
    href: "/applications",
    icon: BriefcaseBusiness,
  },
  {
    label: "Analytics",
    href: "/analytics",
    icon: ChartNoAxesCombined,
  },
  {
    label: "Settings",
    href: "/settings",
    icon: Settings,
  },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const toggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  };

  return (
    <>
      <aside className="flex min-h-screen w-64  shrink-0 flex-col border-r bg-white p-5 dark:border-gray-800 dark:bg-gray-950">
        {/* Logo */}
        <div className="mb-10 flex items-center gap-3 px-2">
          <div className="rounded-lg bg-blue-600 p-2 text-white">
            <Briefcase size={22} />
          </div>

          <span className="text-xl font-bold tracking-tight text-gray-900 dark:text-white">
            JobTracker
          </span>
        </div>

        {/* Navigation */}
        <div className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
          Workspace
        </div>
        <nav aria-label="Main navigation" className="space-y-2">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400"
                    : "text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-900"
                }`}
              >
                <Icon size={20} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Bottom section */}
        <div className="mt-auto space-y-5">
          {/* Theme toggle */}
          <div className="border-t border-gray-200 pt-5 dark:border-gray-800">
            <p className="mb-3 px-2 text-xs font-semibold uppercase tracking-wider text-gray-400">
              Appearance
            </p>

            <button
              type="button"
              onClick={toggleTheme}
              disabled={!mounted}
              aria-label={
                mounted
                  ? `Switch to ${resolvedTheme === "dark" ? "light" : "dark"} theme`
                  : "Change theme"
              }
              className="flex w-full items-center justify-between rounded-lg border border-gray-200 px-4 py-3 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 disabled:opacity-50 dark:border-gray-800 dark:text-gray-300 dark:hover:bg-gray-900 cursor-pointer"
            >
              <span className="flex items-center gap-3">
                {mounted && resolvedTheme === "dark" ? (
                  <Moon size={19} />
                ) : (
                  <Sun size={19} />
                )}

                {mounted
                  ? resolvedTheme === "dark"
                    ? "Dark mode"
                    : "Light mode"
                  : "Appearance"}
              </span>

              <span className="text-xs text-gray-400">
                {mounted ? "Change" : "..."}
              </span>
            </button>
          </div>

          {/* Footer */}
          <div className="border-t border-gray-200 pt-4 dark:border-gray-800">
            <p className="px-2 text-xs text-gray-400">JobTracker v1.0</p>
          </div>
        </div>
      </aside>
    </>
  );
}

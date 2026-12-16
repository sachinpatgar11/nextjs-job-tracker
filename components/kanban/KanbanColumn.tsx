"use client";

import { useDroppable } from "@dnd-kit/core";

import type { ApplicationStatus } from "@/data/applications";

interface KanbanColumnProps {
  status: ApplicationStatus;
  color: string;
  count: number;
  children: React.ReactNode;
}

export default function KanbanColumn({
  status,
  color,
  count,
  children,
}: KanbanColumnProps) {
  const { setNodeRef, isOver } = useDroppable({
    id: status,
  });

  return (
    <div
      ref={setNodeRef}
      className={`min-h-64 rounded-xl border border-gray-200 border-t-4 ${color} p-4 transition-colors dark:border-gray-800 ${
        isOver
          ? "bg-blue-50 dark:bg-blue-500/10"
          : "bg-gray-50 dark:bg-gray-900"
      }`}
    >
      <div className="mb-4 flex items-center justify-between">
        <h2 className="font-semibold text-gray-900 dark:text-white">
          {status}
        </h2>

        <span className="rounded-full bg-gray-200 px-2.5 py-1 text-xs font-medium text-gray-700 dark:bg-gray-800 dark:text-gray-300">
          {count}
        </span>
      </div>

      <div className="min-h-40 space-y-3">{children}</div>
    </div>
  );
}

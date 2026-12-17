"use client";

import Link from "next/link";
import { useDraggable } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical } from "lucide-react";

import type { Application } from "@/data/applications";

interface KanbanCardProps {
  application: Application;
  children: React.ReactNode;
}

export default function KanbanCard({ application, children }: KanbanCardProps) {
  const { attributes, listeners, setNodeRef, transform, isDragging } =
    useDraggable({
      id: application.id,
      data: {
        status: application.status,
      },
    });

  const style = {
    transform: CSS.Translate.toString(transform),
    opacity: isDragging ? 0.4 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-800 dark:bg-gray-950"
    >
      <div className="flex items-start gap-2">
        <button
          type="button"
          {...listeners}
          {...attributes}
          aria-label={`Drag ${application.company}`}
          className="mt-0.5 cursor-grab touch-none text-gray-400 hover:text-gray-700 active:cursor-grabbing dark:hover:text-gray-200"
        >
          <GripVertical size={18} />
        </button>

        <div className="min-w-0 flex-1">
          <Link
            href={`/applications/${application.id}`}
            className="font-medium text-blue-600 hover:underline dark:text-blue-400"
          >
            {application.company}
          </Link>

          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            {application.position}
          </p>
        </div>
      </div>

      <p className="mt-3 text-xs text-gray-400 dark:text-gray-500">
        {application.appliedDate
          ? new Date(application.appliedDate).toLocaleDateString("en-IN")
          : "Date not provided"}
      </p>

      {children}
    </div>
  );
}

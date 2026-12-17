"use client";

import {
  DndContext,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import { sortableKeyboardCoordinates } from "@dnd-kit/sortable";

import { useApplicationStore } from "@/store/applicationStore";
import type { ApplicationStatus } from "@/data/applications";

import KanbanCard from "./KanbanCard";
import KanbanColumn from "./KanbanColumn";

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

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  const updateApplication = useApplicationStore(
    (state) => state.updateApplication,
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (!over) return;

    const applicationId = Number(active.id);
    const newStatus = over.id as ApplicationStatus;

    const application = applications.find((item) => item.id === applicationId);

    if (!application || application.status === newStatus) return;

    updateApplication(applicationId, {
      status: newStatus,
    });
  };

  return (
    <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
        {columns.map((column) => {
          const columnApplications = applications.filter(
            (application) => application.status === column.title,
          );

          return (
            <KanbanColumn
              key={column.title}
              status={column.title}
              color={column.color}
              count={columnApplications.length}
            >
              {columnApplications.length === 0 ? (
                <p className="rounded-lg border border-dashed border-gray-300 p-4 text-center text-sm text-gray-500 dark:border-gray-700">
                  No applications
                </p>
              ) : (
                columnApplications.map((application) => (
                  <KanbanCard key={application.id} application={application}>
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
                  </KanbanCard>
                ))
              )}
            </KanbanColumn>
          );
        })}
      </div>
    </DndContext>
  );
}

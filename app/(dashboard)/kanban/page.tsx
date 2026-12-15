import KanbanBoard from "@/components/kanban/KanbanBoard";

export default function KanbanPage() {
  return (
    <section>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Application Board
        </h1>

        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
          Visualize and manage your job application pipeline.
        </p>
      </div>

      <KanbanBoard />
    </section>
  );
}

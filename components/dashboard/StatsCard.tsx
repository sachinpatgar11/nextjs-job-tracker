import { LucideIcon } from "lucide-react";

interface statsCardProps {
  title: string;
  value: number;
  icon: LucideIcon;
  description: string;
}

export default function StatsCard({
  title,
  value,
  icon: Icon,
  description,
}: statsCardProps) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-950">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
          {title}
        </p>
        <div className="rounded-lg bg-blue-50 p-2 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
          <Icon size={20} />
        </div>
      </div>
      <h2 className="mt-4 text-3xl font-bold text-gray-900 dark:text-white">
        {value}
      </h2>
      <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
        {description}
      </p>
    </div>
  );
}

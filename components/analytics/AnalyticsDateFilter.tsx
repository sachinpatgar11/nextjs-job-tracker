"use client";

export type DateRange = "7" | "30" | "90" | "all";

interface AnalyticsDateFilterProps {
  value: DateRange;
  onChange: (value: DateRange) => void;
}

const dateRanges: {
  label: string;
  value: DateRange;
}[] = [
  { label: "Last 7 days", value: "7" },
  { label: "Last 30 days", value: "30" },
  { label: "Last 90 days", value: "90" },
  { label: "All time", value: "all" },
];

export default function AnalyticsDateFilter({
  value,
  onChange,
}: AnalyticsDateFilterProps) {
  return (
    <div>
      <label
        htmlFor="analytics-date-range"
        className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300"
      >
        Date range
      </label>

      <select
        id="analytics-date-range"
        value={value}
        onChange={(event) => onChange(event.target.value as DateRange)}
        className="cursor-pointer rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 outline-none focus:ring-2 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-950 dark:text-gray-200"
      >
        {dateRanges.map((range) => (
          <option key={range.value} value={range.value}>
            {range.label}
          </option>
        ))}
      </select>
    </div>
  );
}

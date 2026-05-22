// components/replies/ReplyFilter.tsx

"use client";

interface ReplyFilterProps {
  currentFilter: string;
  onFilterChange: (filter: "all" | "unread" | "positive" | "negative") => void;
}

export default function ReplyFilter({ currentFilter, onFilterChange }: ReplyFilterProps) {
  const filters = ["all", "unread", "positive", "negative"] as const;

  return (
    <div className="flex gap-2">
      {filters.map((filter) => (
        <button
          key={filter}
          onClick={() => onFilterChange(filter)}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            currentFilter === filter
              ? "bg-primary-500 text-light-1"
              : "bg-dark-3 text-light-3 hover:bg-dark-4"
          }`}
        >
          {filter.charAt(0).toUpperCase() + filter.slice(1)}
        </button>
      ))}
    </div>
  );
}

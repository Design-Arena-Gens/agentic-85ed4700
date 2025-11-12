"use client";

import { TodoFilter } from "../types";

type FilterBarProps = {
  activeFilter: TodoFilter;
  onFilterChange: (filter: TodoFilter) => void;
  searchTerm: string;
  onSearchChange: (value: string) => void;
};

const FILTERS: { label: string; value: TodoFilter }[] = [
  { label: "All", value: "all" },
  { label: "Active", value: "active" },
  { label: "Completed", value: "completed" },
];

export function FilterBar({
  activeFilter,
  onFilterChange,
  searchTerm,
  onSearchChange,
}: FilterBarProps) {
  return (
    <div className="flex w-full flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="inline-flex items-center gap-2 rounded-full bg-zinc-100 p-1">
        {FILTERS.map((filter) => (
          <button
            key={filter.value}
            type="button"
            onClick={() => onFilterChange(filter.value)}
            className={`rounded-full px-4 py-1.5 text-sm font-semibold transition ${
              filter.value === activeFilter
                ? "bg-white text-zinc-900 shadow-sm"
                : "text-zinc-500 hover:text-zinc-800"
            }`}
          >
            {filter.label}
          </button>
        ))}
      </div>
      <div className="relative flex w-full sm:w-72">
        <input
          value={searchTerm}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search tasks..."
          className="h-11 w-full rounded-lg border border-zinc-200 bg-white px-4 text-sm text-zinc-700 outline-none transition focus:border-zinc-400 focus:ring-2 focus:ring-zinc-200"
        />
      </div>
    </div>
  );
}

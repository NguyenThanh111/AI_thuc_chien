"use client";

import type { RoleFilter } from "@/contracts/member";

interface RoleFilterBarProps {
  activeRole: RoleFilter;
  onChange: (role: RoleFilter) => void;
}

const FILTER_OPTIONS: ReadonlyArray<{
  value: RoleFilter;
  label: string;
  title: string;
}> = [
  { value: "ALL", label: "All", title: "Hiển thị tất cả thành viên" },
  { value: "PM", label: "PM", title: "Lọc Product / Project Manager" },
  { value: "BA", label: "BA", title: "Lọc Business Analyst" },
  { value: "FE", label: "FE", title: "Lọc Frontend Developer" },
  { value: "BE", label: "BE", title: "Lọc Backend Developer" },
];

export function RoleFilterBar({ activeRole, onChange }: RoleFilterBarProps) {
  return (
    <div
      role="group"
      aria-label="Lọc thành viên theo vai trò"
      className="flex flex-wrap items-center gap-2 rounded-2xl border border-slate-200/90 bg-white p-1.5 shadow-sm"
    >
      {FILTER_OPTIONS.map((option) => {
        const isActive = activeRole === option.value;
        return (
          <button
            key={option.value}
            type="button"
            title={option.title}
            aria-pressed={isActive}
            onClick={() => onChange(option.value)}
            className={`min-h-[38px] min-w-[54px] rounded-xl px-4 py-2 text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-1 ${
              isActive
                ? "bg-indigo-600 text-white shadow-sm shadow-indigo-600/25"
                : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

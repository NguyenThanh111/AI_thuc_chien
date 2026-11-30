import type { MemberRole } from "@/contracts/member";

export interface RoleVisualStyle {
  badge: string;
  avatarBg: string;
  accentBar: string;
  label: string;
}

export const ROLE_STYLES: Record<MemberRole, RoleVisualStyle> = {
  PM: {
    badge: "bg-indigo-50 text-indigo-700 ring-indigo-200",
    avatarBg: "bg-gradient-to-br from-indigo-600 to-violet-600 text-white",
    accentBar: "from-indigo-500 to-violet-500",
    label: "Product / Project Manager",
  },
  BA: {
    badge: "bg-teal-50 text-teal-700 ring-teal-200",
    avatarBg: "bg-gradient-to-br from-teal-600 to-emerald-600 text-white",
    accentBar: "from-teal-500 to-emerald-500",
    label: "Business Analyst",
  },
  FE: {
    badge: "bg-sky-50 text-sky-700 ring-sky-200",
    avatarBg: "bg-gradient-to-br from-sky-600 to-blue-600 text-white",
    accentBar: "from-sky-500 to-blue-500",
    label: "Frontend Developer",
  },
  BE: {
    badge: "bg-amber-50 text-amber-800 ring-amber-200",
    avatarBg: "bg-gradient-to-br from-amber-500 to-orange-600 text-white",
    accentBar: "from-amber-500 to-orange-500",
    label: "Backend Developer",
  },
};

export function getInitials(fullName: string): string {
  const parts = fullName
    .trim()
    .split(/\s+/)
    .filter((part) => part.length > 0);
  if (parts.length === 0) {
    return "??";
  }
  const first = parts[0]?.[0] ?? "";
  const last = parts.length > 1 ? (parts[parts.length - 1]?.[0] ?? "") : "";
  return `${first}${last}`.toUpperCase();
}

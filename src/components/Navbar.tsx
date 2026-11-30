import { Mail } from "lucide-react";
import type { TeamOverview } from "@/contracts/member";

interface NavbarProps {
  team: TeamOverview;
}

export function Navbar({ team }: NavbarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#about"
          className="inline-flex items-center gap-2.5 text-base font-bold tracking-tight text-slate-900 transition-colors hover:text-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 rounded-md"
        >
          <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-xs font-bold text-white shadow-sm"
          >
            AT
          </span>
          <span className="truncate">{team.name}</span>
        </a>

        <nav
          aria-label="Điều hướng chính"
          className="hidden items-center gap-7 text-sm font-medium text-slate-600 sm:flex"
        >
          <a
            href="#about"
            className="transition-colors hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded"
          >
            Giới thiệu
          </a>
          <a
            href="#team"
            className="transition-colors hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded"
          >
            Đội ngũ
          </a>
          <a
            href="#contact"
            className="transition-colors hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded"
          >
            Liên hệ
          </a>
        </nav>

        <a
          href={`mailto:${team.contactEmail}`}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-sm transition-all hover:border-indigo-300 hover:text-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 sm:text-sm"
        >
          <Mail className="h-4 w-4 text-indigo-600" aria-hidden="true" />
          <span className="hidden sm:inline">Liên hệ ngay</span>
          <span className="sm:hidden">Email</span>
        </a>
      </div>
    </header>
  );
}

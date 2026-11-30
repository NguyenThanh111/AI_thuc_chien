import { ArrowDown, Mail, Sparkles } from "lucide-react";
import type { TeamOverview } from "@/contracts/member";

interface HeroSectionProps {
  team: TeamOverview;
}

const WORKFLOW_PILLARS = [
  {
    role: "PM",
    label: "Product & Sprint",
    detail: "Chốt phạm vi MVP, quản trị đường găng và điều phối bàn giao.",
    badgeClass: "bg-indigo-50 text-indigo-700 ring-indigo-200/80",
  },
  {
    role: "BA",
    label: "SRS & Data Contract",
    detail: "Chuẩn hóa FR/NFR, bộ Acceptance Criteria và hợp đồng FE–BE.",
    badgeClass: "bg-teal-50 text-teal-700 ring-teal-200/80",
  },
  {
    role: "FE",
    label: "Responsive UI",
    detail: "Thiết kế giao diện sạch, mượt đa thiết bị và chuẩn WCAG AA.",
    badgeClass: "bg-sky-50 text-sky-700 ring-sky-200/80",
  },
  {
    role: "BE",
    label: "Typed REST API",
    detail: "Thiết kế schema an toàn, validation chặt và kiểm thử tự động.",
    badgeClass: "bg-amber-50 text-amber-700 ring-amber-200/80",
  },
] as const;

export function HeroSection({ team }: HeroSectionProps) {
  return (
    <section
      id="about"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-slate-200/80 bg-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(79,70,229,0.12),transparent)]"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200/80 bg-indigo-50/80 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-indigo-700">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Quy trình open-sdlc-skills · 4 vai trò chuyên sâu</span>
          </div>

          <h1
            id="hero-heading"
            className="mt-5 text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.15]"
          >
            {team.name}
          </h1>

          <p className="mt-4 text-lg font-semibold text-indigo-600 sm:text-xl">
            {team.slogan}
          </p>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            {team.about}
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
            <a
              href="#team"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm shadow-indigo-600/20 transition-all hover:bg-indigo-700 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 sm:w-auto sm:text-base"
            >
              <span>{team.ctaLabel}</span>
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={`mailto:${team.contactEmail}`}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 transition-all hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 sm:w-auto sm:text-base"
            >
              <Mail className="h-4 w-4 text-slate-500" aria-hidden="true" />
              <span>Liên hệ hợp tác</span>
            </a>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {WORKFLOW_PILLARS.map((pillar) => (
            <div
              key={pillar.role}
              className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 text-left transition-colors hover:border-indigo-200 hover:bg-white"
            >
              <div className="flex items-center gap-2.5">
                <span
                  className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-bold ring-1 ring-inset ${pillar.badgeClass}`}
                >
                  {pillar.role}
                </span>
                <span className="text-sm font-semibold text-slate-900">
                  {pillar.label}
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                {pillar.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

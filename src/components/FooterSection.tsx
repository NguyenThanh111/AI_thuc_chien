import { Github, Mail } from "lucide-react";
import type { TeamOverview } from "@/contracts/member";

interface FooterSectionProps {
  team: TeamOverview;
}

export function FooterSection({ team }: FooterSectionProps) {
  return (
    <footer
      id="contact"
      className="border-t border-slate-200 bg-white py-12 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-slate-200/90 bg-slate-900 px-6 py-10 text-white shadow-sm sm:px-10 sm:py-12">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-indigo-300">
                Kết nối hợp tác
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
                Sẵn sàng đồng hành cùng dự án tiếp theo của bạn?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-base">
                Liên hệ trực tiếp với {team.name} qua email hoặc theo dõi mã
                nguồn và tiến độ sprint công khai trên GitHub.
              </p>
            </div>

            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <a
                href={`mailto:${team.contactEmail}`}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-500 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-indigo-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{team.contactEmail}</span>
              </a>

              <a
                href="https://github.com/NguyenThanh111/AI_thuc_chien"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-800 px-5 py-3 text-sm font-semibold text-slate-100 transition-colors hover:border-slate-500 hover:bg-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>GitHub Repo</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} {team.name}. All rights reserved.</p>
          <p>Xây dựng theo quy trình open-sdlc-skills · PM · BA · FE · BE</p>
        </div>
      </div>
    </footer>
  );
}

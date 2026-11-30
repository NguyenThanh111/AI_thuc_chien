"use client";

import {
  AlertCircle,
  Briefcase,
  ExternalLink,
  FolderGit2,
  Github,
  Globe,
  Linkedin,
  Mail,
  RefreshCw,
  X,
} from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import type { MemberDetail } from "@/contracts/member";
import { MemberAvatar } from "@/components/MemberAvatar";
import { fetchMemberDetail } from "@/lib/api-client";
import { ROLE_STYLES } from "@/lib/role-styles";

interface MemberDetailModalProps {
  memberId: string;
  onClose: () => void;
}

export function MemberDetailModal({
  memberId,
  onClose,
}: MemberDetailModalProps) {
  const [member, setMember] = useState<MemberDetail | null>(null);
  const [status, setStatus] = useState<"loading" | "success" | "error">(
    "loading",
  );
  const [errorMessage, setErrorMessage] = useState("");
  const [reloadNonce, setReloadNonce] = useState(0);

  const loadDetail = useCallback(
    async (id: string, signal?: AbortSignal) => {
      setStatus("loading");
      setErrorMessage("");
      try {
        const data = await fetchMemberDetail(id, signal);
        if (!signal?.aborted) {
          setMember(data);
          setStatus("success");
        }
      } catch (error) {
        if (signal?.aborted) {
          return;
        }
        const message =
          error instanceof Error
            ? error.message
            : "Không thể tải thông tin chi tiết thành viên.";
        setErrorMessage(message);
        setStatus("error");
      }
    },
    [],
  );

  useEffect(() => {
    const controller = new AbortController();
    void loadDetail(memberId, controller.signal);
    return () => controller.abort();
  }, [loadDetail, memberId, reloadNonce]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [onClose]);

  const roleStyle = member ? ROLE_STYLES[member.role] : null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/60 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="member-detail-title"
        className="relative flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl sm:rounded-3xl"
      >
        <div
          aria-hidden="true"
          className={`h-1.5 w-full shrink-0 bg-gradient-to-r ${roleStyle?.accentBar ?? "from-indigo-500 to-violet-500"}`}
        />

        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 sm:px-7">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Hồ sơ thành viên
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng hồ sơ"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-7">
          {status === "loading" && (
            <div
              role="status"
              aria-busy="true"
              aria-label="Đang tải hồ sơ chi tiết"
              className="animate-pulse space-y-6"
            >
              <div className="flex items-center gap-4">
                <div className="h-16 w-16 rounded-2xl bg-slate-200" />
                <div className="flex-1 space-y-2">
                  <div className="h-5 w-16 rounded bg-slate-200" />
                  <div className="h-6 w-48 rounded bg-slate-200" />
                  <div className="h-4 w-36 rounded bg-slate-100" />
                </div>
              </div>
              <div className="space-y-2">
                <div className="h-4 w-full rounded bg-slate-100" />
                <div className="h-4 w-5/6 rounded bg-slate-100" />
              </div>
              <div className="h-28 w-full rounded-2xl bg-slate-100" />
              <div className="h-24 w-full rounded-2xl bg-slate-100" />
            </div>
          )}

          {status === "error" && (
            <div
              role="alert"
              className="rounded-2xl border border-rose-200 bg-rose-50/70 p-6 text-center"
            >
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-rose-100 text-rose-600">
                <AlertCircle className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3
                id="member-detail-title"
                className="mt-4 text-base font-bold text-slate-900"
              >
                Không thể tải hồ sơ chi tiết
              </h3>
              <p className="mt-2 text-sm text-slate-600">{errorMessage}</p>
              <div className="mt-5 flex flex-col justify-center gap-2.5 sm:flex-row">
                <button
                  type="button"
                  onClick={() => setReloadNonce((n) => n + 1)}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                >
                  <RefreshCw className="h-4 w-4" aria-hidden="true" />
                  <span>Thử lại</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                >
                  Đóng
                </button>
              </div>
            </div>
          )}

          {status === "success" && member && roleStyle && (
            <div className="space-y-7">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <MemberAvatar
                  fullName={member.fullName}
                  role={member.role}
                  avatarUrl={member.avatarUrl}
                  size="lg"
                />
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`inline-flex items-center rounded-md px-2.5 py-0.5 text-xs font-bold ring-1 ring-inset ${roleStyle.badge}`}
                    >
                      {member.role}
                    </span>
                    <span className="text-sm font-medium text-slate-500">
                      {member.roleTitle}
                    </span>
                  </div>
                  <h2
                    id="member-detail-title"
                    className="mt-1 text-2xl font-bold tracking-tight text-slate-900"
                  >
                    {member.fullName}
                  </h2>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                {member.shortBio}
              </p>

              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Kỹ năng chính
                </h3>
                <ul className="mt-2.5 flex flex-wrap gap-2">
                  {member.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-lg bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>

              {member.experience.length > 0 && (
                <div>
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
                    <Briefcase className="h-4 w-4 text-indigo-600" aria-hidden="true" />
                    <h3>Kinh nghiệm</h3>
                  </div>
                  <ol className="mt-3 space-y-3">
                    {member.experience.map((item) => (
                      <li
                        key={`${item.period}-${item.title}`}
                        className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4"
                      >
                        <p className="text-xs font-semibold text-indigo-600">
                          {item.period}
                        </p>
                        <p className="mt-1 text-sm font-bold text-slate-900">
                          {item.title}
                        </p>
                        <p className="mt-1 text-sm leading-relaxed text-slate-600">
                          {item.summary}
                        </p>
                      </li>
                    ))}
                  </ol>
                </div>
              )}

              {member.featuredProjects.length > 0 && (
                <div>
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
                    <FolderGit2 className="h-4 w-4 text-indigo-600" aria-hidden="true" />
                    <h3>Dự án tiêu biểu</h3>
                  </div>
                  <div className="mt-3 space-y-3">
                    {member.featuredProjects.map((project) => (
                      <div
                        key={`${project.name}-${project.role}`}
                        className="rounded-2xl border border-indigo-100 bg-indigo-50/40 p-4"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div>
                            <p className="text-sm font-bold text-slate-900">
                              {project.name}
                            </p>
                            <p className="text-xs font-semibold text-indigo-700">
                              Vai trò: {project.role}
                            </p>
                          </div>
                          {project.link && (
                            <a
                              href={project.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 rounded-lg border border-indigo-200 bg-white px-2.5 py-1 text-xs font-semibold text-indigo-700 transition-colors hover:bg-indigo-600 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                            >
                              <span>Xem dự án</span>
                              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          )}
                        </div>
                        <p className="mt-2 text-sm leading-relaxed text-slate-600">
                          {project.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Kênh liên hệ
                </h3>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {member.contacts.email && (
                    <a
                      href={`mailto:${member.contacts.email}`}
                      className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>{member.contacts.email}</span>
                    </a>
                  )}

                  {member.contacts.githubUrl && (
                    <a
                      href={member.contacts.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                    >
                      <Github className="h-4 w-4" aria-hidden="true" />
                      <span>GitHub</span>
                    </a>
                  )}

                  {member.contacts.linkedinUrl && (
                    <a
                      href={member.contacts.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                    >
                      <Linkedin className="h-4 w-4" aria-hidden="true" />
                      <span>LinkedIn</span>
                    </a>
                  )}

                  {member.contacts.portfolioUrl && (
                    <a
                      href={member.contacts.portfolioUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                    >
                      <Globe className="h-4 w-4" aria-hidden="true" />
                      <span>Portfolio</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="flex justify-end border-t border-slate-100 bg-slate-50/70 px-5 py-3.5 sm:px-7">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          >
            Đóng
          </button>
        </div>
      </div>
    </div>
  );
}

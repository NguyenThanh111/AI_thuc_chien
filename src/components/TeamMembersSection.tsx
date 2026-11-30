"use client";

import { AlertCircle, RefreshCw, SearchX, Users } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import type { MemberSummary, RoleFilter } from "@/contracts/member";
import { fetchMembers } from "@/lib/api-client";
import { MemberCard } from "@/components/MemberCard";
import { MemberDetailModal } from "@/components/MemberDetailModal";
import { RoleFilterBar } from "@/components/RoleFilterBar";

interface TeamMembersSectionProps {
  onSelectMember?: (memberId: string) => void;
}

function MemberCardSkeleton() {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm">
      <div className="h-1.5 w-full bg-slate-200" />
      <div className="flex flex-1 animate-pulse flex-col p-6">
        <div className="flex items-start gap-4">
          <div className="h-14 w-14 shrink-0 rounded-2xl bg-slate-200" />
          <div className="flex-1 space-y-2">
            <div className="h-5 w-12 rounded-md bg-slate-200" />
            <div className="h-5 w-32 rounded bg-slate-200" />
            <div className="h-3.5 w-24 rounded bg-slate-100" />
          </div>
        </div>
        <div className="mt-5 space-y-2">
          <div className="h-3.5 w-full rounded bg-slate-100" />
          <div className="h-3.5 w-5/6 rounded bg-slate-100" />
          <div className="h-3.5 w-4/6 rounded bg-slate-100" />
        </div>
        <div className="mt-6 flex flex-wrap gap-2">
          <div className="h-6 w-20 rounded-lg bg-slate-100" />
          <div className="h-6 w-16 rounded-lg bg-slate-100" />
          <div className="h-6 w-24 rounded-lg bg-slate-100" />
        </div>
        <div className="mt-6 border-t border-slate-100 pt-4">
          <div className="h-10 w-full rounded-xl bg-slate-200" />
        </div>
      </div>
    </div>
  );
}

export function TeamMembersSection({
  onSelectMember,
}: TeamMembersSectionProps) {
  const [roleFilter, setRoleFilter] = useState<RoleFilter>("ALL");
  const [members, setMembers] = useState<MemberSummary[]>([]);
  const [selectedMemberId, setSelectedMemberId] = useState<string | null>(null);
  const [status, setStatus] = useState<"loading" | "success" | "error">(
    "loading",
  );
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [reloadNonce, setReloadNonce] = useState(0);

  const loadMembers = useCallback(
    async (filter: RoleFilter, signal?: AbortSignal) => {
      setStatus("loading");
      setErrorMessage("");
      try {
        const data = await fetchMembers(filter, signal);
        if (!signal?.aborted) {
          setMembers(data);
          setStatus("success");
        }
      } catch (error) {
        if (signal?.aborted) {
          return;
        }
        const message =
          error instanceof Error
            ? error.message
            : "Đã có lỗi xảy ra khi tải danh sách thành viên.";
        setErrorMessage(message);
        setStatus("error");
      }
    },
    [],
  );

  useEffect(() => {
    const controller = new AbortController();
    void loadMembers(roleFilter, controller.signal);
    return () => controller.abort();
  }, [loadMembers, roleFilter, reloadNonce]);

  const handleRetry = () => {
    setReloadNonce((prev) => prev + 1);
  };

  const handleSelect = (memberId: string) => {
    setSelectedMemberId(memberId);
    onSelectMember?.(memberId);
  };

  return (
    <section
      id="team"
      aria-labelledby="team-heading"
      className="scroll-mt-20 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-indigo-600">
              <Users className="h-4 w-4" aria-hidden="true" />
              <span>Đội ngũ nòng cốt</span>
            </div>
            <h2
              id="team-heading"
              className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
            >
              4 vai trò chuyên môn — 1 quy trình thống nhất
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
              Dữ liệu hồ sơ được tải trực tiếp từ Backend API. Lọc theo vai trò
              hoặc nhấn vào từng thành viên để xem hồ sơ chi tiết.
            </p>
          </div>

          <div className="shrink-0">
            <RoleFilterBar activeRole={roleFilter} onChange={setRoleFilter} />
          </div>
        </div>

        <div className="mt-10">
          {status === "loading" && (
            <div
              role="status"
              aria-busy="true"
              aria-label="Đang tải danh sách thành viên"
              className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4"
            >
              {Array.from({ length: 4 }).map((_, index) => (
                <MemberCardSkeleton key={index} />
              ))}
            </div>
          )}

          {status === "error" && (
            <div
              role="alert"
              className="mx-auto max-w-xl rounded-2xl border border-rose-200 bg-rose-50/70 p-6 text-center shadow-sm sm:p-8"
            >
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-rose-100 text-rose-600">
                <AlertCircle className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-base font-bold text-slate-900">
                Không thể tải danh sách thành viên
              </h3>
              <p className="mt-2 text-sm text-slate-600">{errorMessage}</p>
              <button
                type="button"
                onClick={handleRetry}
                className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
              >
                <RefreshCw className="h-4 w-4" aria-hidden="true" />
                <span>Thử lại</span>
              </button>
            </div>
          )}

          {status === "success" && members.length === 0 && (
            <div className="mx-auto max-w-xl rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-500">
                <SearchX className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-base font-bold text-slate-900">
                {roleFilter === "ALL"
                  ? "Hiện chưa có thành viên nào"
                  : `Chưa có thành viên nào thuộc vai trò ${roleFilter}`}
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                Thử chuyển bộ lọc sang tất cả để xem đầy đủ danh sách đội ngũ.
              </p>
              {roleFilter !== "ALL" && (
                <button
                  type="button"
                  onClick={() => setRoleFilter("ALL")}
                  className="mt-5 inline-flex items-center justify-center rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
                >
                  Xem tất cả thành viên
                </button>
              )}
            </div>
          )}

          {status === "success" && members.length > 0 && (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
              {members.map((member) => (
                <MemberCard
                  key={member.id}
                  member={member}
                  onSelect={handleSelect}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {selectedMemberId && (
        <MemberDetailModal
          memberId={selectedMemberId}
          onClose={() => setSelectedMemberId(null)}
        />
      )}
    </section>
  );
}

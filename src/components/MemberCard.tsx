"use client";

import { ArrowUpRight } from "lucide-react";
import type { MemberSummary } from "@/contracts/member";
import { MemberAvatar } from "@/components/MemberAvatar";
import { ROLE_STYLES } from "@/lib/role-styles";

interface MemberCardProps {
  member: MemberSummary;
  onSelect: (memberId: string) => void;
}

export function MemberCard({ member, onSelect }: MemberCardProps) {
  const roleStyle = ROLE_STYLES[member.role];

  return (
    <article
      data-testid={`member-card-${member.role.toLowerCase()}`}
      onClick={() => onSelect(member.id)}
      className="group relative flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-md"
    >
      <div
        aria-hidden="true"
        className={`h-1.5 w-full bg-gradient-to-r ${roleStyle.accentBar}`}
      />

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-start gap-4">
          <MemberAvatar
            fullName={member.fullName}
            role={member.role}
            avatarUrl={member.avatarUrl}
          />
          <div className="min-w-0 flex-1">
            <span
              className={`inline-flex items-center rounded-md px-2.5 py-0.5 text-xs font-bold ring-1 ring-inset ${roleStyle.badge}`}
            >
              {member.role}
            </span>
            <h3 className="mt-1.5 text-base font-bold leading-snug tracking-tight text-slate-900">
              {member.fullName}
            </h3>
            <p className="text-xs font-medium text-slate-500">
              {member.roleTitle}
            </p>
          </div>
        </div>

        <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-600">
          {member.shortBio}
        </p>

        <div className="mt-5">
          <p className="sr-only">Kỹ năng nổi bật</p>
          <ul className="flex flex-wrap gap-1.5">
            {member.skills.map((skill) => (
              <li
                key={skill}
                className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700"
              >
                {skill}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 border-t border-slate-100 pt-4">
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              onSelect(member.id);
            }}
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
          >
            <span>Xem chi tiết</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </article>
  );
}

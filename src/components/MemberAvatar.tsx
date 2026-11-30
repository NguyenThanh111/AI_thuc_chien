"use client";

import { useState } from "react";
import type { MemberRole } from "@/contracts/member";
import { getInitials, ROLE_STYLES } from "@/lib/role-styles";

interface MemberAvatarProps {
  fullName: string;
  role: MemberRole;
  avatarUrl: string | null | undefined;
  size?: "md" | "lg";
}

export function MemberAvatar({
  fullName,
  role,
  avatarUrl,
  size = "md",
}: MemberAvatarProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const style = ROLE_STYLES[role];
  const sizeClass =
    size === "lg" ? "h-16 w-16 text-xl rounded-2xl" : "h-14 w-14 text-base rounded-2xl";

  if (avatarUrl && !imageFailed) {
    return (
      /* eslint-disable-next-line @next/next/no-img-element */
      <img
        src={avatarUrl}
        alt={`Ảnh đại diện của ${fullName}`}
        loading="lazy"
        onError={() => setImageFailed(true)}
        className={`${sizeClass} shrink-0 object-cover ring-2 ring-white shadow-sm`}
      />
    );
  }

  return (
    <div
      role="img"
      aria-label={`Ảnh đại diện chữ viết tắt của ${fullName}`}
      className={`${sizeClass} ${style.avatarBg} flex shrink-0 items-center justify-center font-bold tracking-wide shadow-sm ring-2 ring-white`}
    >
      {getInitials(fullName)}
    </div>
  );
}

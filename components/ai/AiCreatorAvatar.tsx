"use client";

import Image from "next/image";
import { useState } from "react";

interface AiCreatorAvatarProps {
  name: string;
  initials: string;
  avatarSrc?: string;
  size?: "sm" | "md" | "lg";
}

const SIZE_MAP = {
  sm: { box: "h-9 w-9 text-xs", px: 36 },
  md: { box: "h-10 w-10 text-xs", px: 40 },
  lg: { box: "h-14 w-14 text-base", px: 56 },
} as const;

export function AiCreatorAvatar({
  name,
  initials,
  avatarSrc,
  size = "md",
}: AiCreatorAvatarProps) {
  const dims = SIZE_MAP[size];
  const [imgFailed, setImgFailed] = useState(false);

  if (avatarSrc && !imgFailed) {
    return (
      <span
        className={`relative inline-flex shrink-0 overflow-hidden rounded-full border border-slate-200 bg-slate-100 ${dims.box}`}
      >
        <Image
          src={avatarSrc}
          alt={name}
          width={dims.px}
          height={dims.px}
          unoptimized
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover"
        />
      </span>
    );
  }

  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 items-center justify-center rounded-full border border-blue-200 bg-blue-50 font-semibold text-blue-700 ${dims.box}`}
    >
      {initials}
    </span>
  );
}

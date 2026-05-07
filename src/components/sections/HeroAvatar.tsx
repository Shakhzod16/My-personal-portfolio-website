"use client";

import Image from "next/image";
import { useState } from "react";

import { PERSONAL } from "@/data/personal";

/** `public/profile.jpg` faylini qoʻying; yoʻq boʻlmasa SVG placeholder koʻrinadi. */
export function HeroAvatar() {
  const [src] = useState("/avatar-placeholder.png");

  return (
    <figure className="relative mx-auto w-[min(100%,296px)] max-w-[296px]">
      <div
        className="absolute -inset-3 rounded-[2.25rem] bg-gradient-to-br from-stone-700/45 via-[#8b7968]/35 to-[#6b7160]/40 blur-2xl dark:from-stone-600/35 dark:via-[#8b9578]/28 dark:to-stone-700/35"
        aria-hidden
      />
      <div
        aria-hidden
        className="absolute -inset-px rounded-[1.875rem] bg-gradient-to-br from-[var(--accent)] via-[#6b5544] to-[var(--accent-olive)] opacity-[0.92] dark:opacity-95"
      />

      <div className="relative overflow-hidden rounded-[1.8125rem] border border-white/40 bg-[var(--bg-card)] p-1 shadow-[0_24px_64px_-14px_color-mix(in_srgb,var(--accent)_22%,transparent)] ring-4 ring-[var(--accent-ring)] dark:border-white/10 dark:shadow-[0_28px_80px_-16px_color-mix(in_srgb,var(--accent-olive)_22%,transparent)]">
        <div className="relative aspect-square overflow-hidden rounded-[1.4rem] bg-[var(--bg-secondary)]">
          <Image
            src={src}
            alt={PERSONAL.name}
            width={280}
            height={280}
            className="h-full w-full object-cover"
            priority
            sizes="(max-width: 1024px) 70vw, 296px"
          />
        </div>
      </div>
    </figure>
  );
}

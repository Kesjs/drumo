"use client";

import { useId } from "react";
import { useI18n } from "./i18n-provider";

export function LogoMark({ className = "h-10 w-10" }: { className?: string }) {
  const uid = useId().replace(/:/g, "");
  const gradId = `ps-grad-${uid}`;
  const clipId = `ps-clip-${uid}`;

  return (
    <svg viewBox="0 0 64 64" className={className} role="img" aria-label="PermiStart">
      <defs>
        <linearGradient id={gradId} x1="8" y1="6" x2="56" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#1E3A8A" />
        </linearGradient>
        <clipPath id={clipId}>
          <circle cx="32" cy="32" r="29" />
        </clipPath>
      </defs>
      <circle cx="32" cy="32" r="29" fill={`url(#${gradId})`} />
      <g clipPath={`url(#${clipId})`}>
        <path
          d="M13 44A22 22 0 1 1 51 44"
          fill="none"
          stroke="#38BDF8"
          strokeWidth="3.8"
          strokeLinecap="round"
        />
        <path d="M27.5 23L11 63H53L36.5 23Z" fill="#0F172A" />
        <path
          d="M27.5 23L11 63M36.5 23L53 63"
          stroke="#FFFFFF"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M32 27.5V32.5M32 38V44.5M32 50.5V58"
          stroke="#38BDF8"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <circle cx="32" cy="17.5" r="3.6" fill="#FFFFFF" />
      </g>
    </svg>
  );
}

export function Logo({
  className = "h-10",
  tagline = true,
  onDark = false,
}: {
  className?: string;
  tagline?: boolean;
  onDark?: boolean;
}) {
  const { t } = useI18n();
  return (
    <span
      className={`inline-flex items-center gap-2.5 ${className}`}
      role="img"
      aria-label={`PermiStart — ${t.brandTagline}`}
    >
      <LogoMark className="h-full w-auto shrink-0" />
      <span className="flex flex-col justify-center leading-none">
        <span className="font-cond text-2xl font-bold tracking-tight text-current">
          Permi<span className={onDark ? "text-signal-light" : "text-signal"}>Start</span>
        </span>
        {tagline ? (
          <span className="mt-0.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-current/70">
            {t.brandTagline}
          </span>
        ) : null}
      </span>
    </span>
  );
}

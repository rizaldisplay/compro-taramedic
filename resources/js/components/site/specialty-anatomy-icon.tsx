import type { ReactNode } from "react";

export type AnatomyIconName =
  | "internal-organs"
  | "child-anatomy"
  | "uterus"
  | "heart"
  | "eye"
  | "skin"
  | "nervous-system"
  | "ear"
  | "tooth"
  | "surgical-anatomy"
  | "musculoskeletal"
  | "multi-organ";

const anatomyDrawings: Record<AnatomyIconName, ReactNode> = {
  "internal-organs": (
    <g>
      <path d="M18 14c3-4 8-6 14-6s11 2 14 6l7 8 4 12-4 16-10 8H21l-10-8-4-16 4-12 7-8Z" />
      <path d="M30 20c-4-4-9-2-10 5l-1 9c0 4 4 6 8 4l4-3V20Zm4 0c4-4 9-2 10 5l1 9c0 4-4 6-8 4l-4-3V20Z" />
      <path d="M19 40c4-4 9-3 13 0-2 5-8 8-13 5-2-1-2-3 0-5Zm16 0c3-4 9-4 11 0 2 4-1 8-5 8-4 0-7-3-6-8Z" />
      <path d="M24 49c2-3 5-2 8-2s6-1 8 2c2 3-1 6-4 5-2-1-3-1-4 0-2 1-4 1-6 0-3-1-4-3-2-5Z" />
      <path d="M29 30h1m4 0h1" />
    </g>
  ),
  "child-anatomy": (
    <g>
      <circle cx="32" cy="10" r="6" />
      <path d="M25 19c2-2 4-3 7-3s5 1 7 3l4 8-3 12-5 4H29l-5-4-3-12 4-8Z" />
      <path d="m25 22-7 5-4 10m25-15 7 5 4 10M29 43l-2 12m8-12 2 12" />
      <path d="M28 25c-2 3-2 7 0 10m8-10c2 3 2 7 0 10m-4-5v5" />
    </g>
  ),
  uterus: (
    <g>
      <circle cx="10" cy="16" r="3" />
      <circle cx="54" cy="16" r="3" />
      <path d="M29 25c-5-4-8-8-13-8m19 8c5-4 8-8 13-8" />
      <path d="M26 24c0-5 3-8 6-8s6 3 6 8c0 6-2 11-6 13-4-2-6-7-6-13Z" />
      <path d="M32 37v9m-4 0h8m-6 0v5m4-5v5" />
      <path d="M24 21c-3-2-5-3-8-3m24 3c3-2 5-3 8-3" />
    </g>
  ),
  heart: (
    <g>
      <path d="M32 55 17 42C8 34 10 21 19 18c6-2 11 1 13 7 2-6 7-9 13-7 9 3 11 16 2 24L32 55Z" />
      <path d="M29 24c-2-5-1-11 3-14 4-3 9 0 8 5l-1 7m-7 4v27" />
      <path d="M25 31c-2 4-2 8 0 12m14-12c2 4 2 8 0 12m-7-11v18m-1-10c-4-3-7-4-11-3m12 3c4-3 7-4 11-3" />
      <path d="M39 22c2-2 4-3 7-3" />
    </g>
  ),
  eye: (
    <g>
      <path d="M6 32c7-10 16-15 26-15s19 5 26 15c-7 10-16 15-26 15S13 42 6 32Z" />
      <circle cx="32" cy="32" r="9" />
      <circle cx="32" cy="32" r="3" />
      <path d="M41 32h12l5 3m-25-18v6" />
    </g>
  ),
  skin: (
    <g>
      <path d="M7 22c6-3 10 3 16 0s10-3 16 0 12 3 18 0" />
      <path d="M7 31c6-3 10 3 16 0s10-3 16 0 12 3 18 0" />
      <path d="M7 43c6-3 10 3 16 0s10-3 16 0 12 3 18 0" />
      <path d="M7 52h50M32 8v18c0 5-4 8-4 14 0 4 3 7 4 11" />
      <path d="M27 38c-2 2-2 5 0 7 2 2 6 2 8 0 2-2 1-5-1-7m-2-13c-2 0-4-1-5-3" />
    </g>
  ),
  "nervous-system": (
    <g>
      <path d="M32 8c-3-4-9-3-11 1-5-1-9 3-8 8-4 3-4 9-1 12-2 5 1 10 5 11 0 5 5 8 10 6l5-4V12l-4-4Zm0 0c3-4 9-3 11 1 5-1 9 3 8 8 4 3 4 9 1 12 2 5-1 10-5 11 0 5-5 8-10 6l-5-4" />
      <path d="M32 12v31m-8-26c4 1 5 4 5 7m-10-2c4 0 6 3 6 6m19-11c-4 1-5 4-5 7m10-2c-4 0-6 3-6 6" />
      <path d="M32 43v12m0-7-5 4m5-2 5 4" />
    </g>
  ),
  ear: (
    <g>
      <path d="M44 39c-2 8-7 14-13 14-5 0-8-4-8-9 0-4 2-7 5-10 4-4 6-6 6-11 0-4-3-7-7-7-5 0-8 4-8 9" />
      <path d="M17 26c0-10 7-17 17-17 11 0 18 8 18 19 0 6-2 10-6 14" />
      <path d="M28 27c0-3 2-5 5-5 3 0 5 2 5 5 0 3-2 5-4 7-2 2-3 4-3 7 0 2 1 4 3 4 2 0 3-2 4-4" />
      <path d="M22 39c-3-3-5-7-5-12m28 14c3-2 5-6 5-10" />
    </g>
  ),
  tooth: (
    <g>
      <path d="M15 18c4-5 11-5 17-2 6-3 13-3 17 2 4 5 2 13 0 20-2 7-4 16-8 17-4 1-5-10-9-10s-5 11-9 10c-4-1-6-10-8-17-2-7-4-15 0-20Z" />
      <path d="M20 21c3-2 7-2 12 0 5-2 9-2 12 0m-15 0c-1 7-1 13-1 19m8-19c1 7 1 13 1 19" />
      <path d="M26 40c2 2 4 3 6 3s4-1 6-3" />
    </g>
  ),
  "surgical-anatomy": (
    <g>
      <path d="M18 14c3-4 8-6 14-6s11 2 14 6l7 8 4 12-4 16-10 8H21l-10-8-4-16 4-12 7-8Z" />
      <path d="M21 29c-4 1-6 5-5 9 1 5 5 8 9 6 3-1 4-5 3-9-1-5-3-7-7-6Zm22 0c4 1 6 5 5 9-1 5-5 8-9 6-3-1-4-5-3-9 1-5 3-7 7-6Z" />
      <path d="M25 45c2 3 4 4 7 4s5-1 7-4m-14 8 7 3 7-3" />
      <path d="M32 18v7m-8-3c2 1 4 2 8 2s6-1 8-2" />
    </g>
  ),
  musculoskeletal: (
    <g>
      <path d="M26 7c-3 2-4 6-2 9l7 15-7 5c-3 2-4 6-2 9l6 11c2 3 6 4 9 2 3-2 4-6 2-9l-5-9 7-6c3-2 4-6 2-9L35 10c-2-3-6-4-9-3Z" />
      <path d="M27 31c-3 1-5 3-6 6l-5 4m20-10c3 1 5 3 6 6l5 4" />
      <path d="M24 37c3 1 5 3 8 3s5-2 8-3m-15 7c2-2 5-3 7-3s5 1 7 3" />
    </g>
  ),
  "multi-organ": (
    <g>
      <path d="M22 10c2-3 6-5 10-5s8 2 10 5l5 8 5 3 3 12-5 10-6 4H20l-6-4-5-10 3-12 5-3 5-8Z" />
      <path d="M30 18c-4-3-7-1-8 4l-1 6c0 3 3 4 6 3l3-2v-11Zm4 0c4-3 7-1 8 4l1 6c0 3-3 4-6 3l-3-2V18Z" />
      <path d="M31 26c-2 3-2 6 1 8 3-1 5-4 4-7-1-2-3-2-5-1Zm-10 7c3-2 7-1 11 1-1 4-5 6-10 5-3-1-3-4-1-6Zm13 2c2-3 6-3 9-1 1 3-1 6-4 6-3 0-5-2-5-5Z" />
      <path d="M25 44c2-2 5-2 7-1 2-1 5-1 7 1 2 2 0 5-2 5-2-1-3-1-5 0-2-1-3-1-5 0-2 0-4-3-2-5Z" />
    </g>
  ),
};

export function SpecialtyAnatomyIcon({
  name,
  className,
}: {
  name: AnatomyIconName;
  className?: string;
}) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="4.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {anatomyDrawings[name]}
    </svg>
  );
}

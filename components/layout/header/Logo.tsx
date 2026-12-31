"use client";

import Link from "next/link";
import { useTranslation } from "@/lib/i18n/context";

export function Logo() {
  const { href, t } = useTranslation();
  return (
    <Link
      href={`${href({ page: "home" })}#top`}
      aria-label={t.header.logoLabel}
      className="header-brand"
    >
      <span className="brand-monogram" aria-hidden="true">
        {/* Guanacaste tree, the national tree of Costa Rica (redesign F2). */}
        <svg viewBox="0 0 32 32" fill="none">
          <path fill="currentColor" d="M1 15.1C1 13.3 2.6 11.66 4.8 11.13 5.8 9.62 8 8.73 10 8.85 11.6 7.69 14.2 7.33 16 7.9 17.8 7.33 20.4 7.69 22 8.85 24 8.73 26.2 9.62 27.2 11.13 29.4 11.66 31 13.3 31 15.1 31 16.7 29.4 17.5 27.8 17 26.8 18.2 24.6 18.4 23.4 17.4 22.2 18.4 20 18.5 18.8 17.5L13.2 17.5C12 18.5 9.8 18.4 8.6 17.4 7.4 18.4 5.2 18.2 4.2 17 2.6 17.5 1 16.7 1 15.1Z"/>
          <path stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" d="M16 21.5L9.6 16.3M16 21.5L22.4 16.3M16 21.5V16.3"/>
          <path fill="currentColor" d="M13.75 21.1C14.6 21.9 17.4 21.9 18.25 21.1V28.5H13.75Z"/>
        </svg>
      </span>
      <span className="brand-name">
        gerardo<span className="text-accent">.mm</span>
      </span>
    </Link>
  );
}

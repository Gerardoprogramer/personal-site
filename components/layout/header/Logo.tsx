"use client";

import Link from "next/link";
import { useTranslation } from "@/lib/i18n/context";
import { TreeMark } from "@/components/shared/TreeMark";

export function Logo() {
  const { href, t } = useTranslation();
  return (
    <Link
      href={`${href({ page: "home" })}#top`}
      aria-label={t.header.logoLabel}
      className="header-brand"
    >
      <span className="brand-monogram" aria-hidden="true">
        <TreeMark />
      </span>
      <span className="brand-name">
        gerardo<span className="text-accent">.mm</span>
      </span>
    </Link>
  );
}

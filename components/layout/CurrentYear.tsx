"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

// The pages are prerendered, so their HTML carries the year of the build.
// Hydration uses that same year (no mismatch); right after, React re-renders
// with the visitor's current year, so the footer never goes stale between
// deploys. Without JavaScript the build year stays.
export function CurrentYear({ buildYear }: { buildYear: number }) {
  return useSyncExternalStore(
    subscribe,
    () => new Date().getFullYear(),
    () => buildYear,
  );
}

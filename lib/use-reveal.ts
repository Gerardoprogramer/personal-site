"use client";

import { useEffect, useRef } from "react";

// Soft entrance for blocks below the fold (redesign F7).
//
// The server HTML has no reveal state, so the content is visible when
// JavaScript fails or has not loaded yet. After hydration, a block that is
// still below the viewport gets data-reveal="pending" (hidden by CSS, only
// when the visitor allows motion); when it scrolls into view it gets
// data-reveal="in" and fades up once. Blocks already in or above the viewport
// are never hidden, so deep links and restored scroll positions show them
// at once. React never renders data-reveal, so writing it does not fight
// hydration or re-renders.

type Reveal = () => void;

let observer: IntersectionObserver | null = null;
const reveals = new WeakMap<Element, Reveal>();

function getObserver() {
  observer ??= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        reveals.get(entry.target)?.();
      }
    },
    // Start a little before the block's top reaches the bottom edge.
    { rootMargin: "0px 0px -8% 0px" },
  );
  return observer;
}

export function useReveal<T extends HTMLElement>(delayMs = 0) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (!window.matchMedia("(prefers-reduced-motion: no-preference)").matches) {
      return;
    }
    if (el.getBoundingClientRect().top < window.innerHeight) return;

    const io = getObserver();
    if (delayMs) el.style.setProperty("--reveal-delay", `${delayMs}ms`);
    el.dataset.reveal = "pending";
    reveals.set(el, () => {
      el.dataset.reveal = "in";
      io.unobserve(el);
      reveals.delete(el);
    });
    io.observe(el);

    return () => {
      io.unobserve(el);
      reveals.delete(el);
      delete el.dataset.reveal;
    };
  }, [delayMs]);

  return ref;
}

"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useLayoutEffect, type MouseEvent } from "react";
import { useTranslation } from "@/lib/i18n/context";
import {
  captureAnchor,
  scrollDelta,
  type AnchorNode,
  type ReadingAnchor,
} from "@/lib/reading-anchor";
import { parsePath, pathFor, type RouteKey } from "@/lib/routes";

const LANGS = ["es", "en"] as const;

function className(active: boolean) {
  return `min-h-10 min-w-10 rounded-full transition-colors ${active ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground"}`;
}

export function LanguageSwitcher() {
  const { routing } = useTranslation();
  return routing === "path" ? <PathSwitcher /> : <LegacySwitcher />;
}

// app/(legacy): buttons that switch ?lang= in place.
function LegacySwitcher() {
  const { language, setLanguage, t } = useTranslation();
  return (
    <div
      role="group"
      aria-label={t.nav.languageSwitcher}
      className="flex rounded-full border border-border p-0.5 font-mono-tech text-xs"
    >
      {LANGS.map((lang) => (
        <button
          key={lang}
          type="button"
          onClick={() => setLanguage(lang)}
          aria-pressed={language === lang}
          className={className(language === lang)}
        >
          {lang.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

// The reading line: a third of the way down the viewport, below the fixed
// header.
const readingLine = () => Math.round(window.innerHeight / 3);

const main = () =>
  document.getElementById("main-content") as unknown as AnchorNode | null;

// Set by the click, read once by the page in the other language. Module
// state, because the switcher remounts with the new [lang] layout.
let pending: { pathname: string; anchor: ReadingAnchor } | null = null;

function rememberAnchor(pathname: string, anchor: ReadingAnchor) {
  pending = { pathname, anchor };
}

function takeAnchor(pathname: string) {
  if (!pending || pending.pathname !== pathname) return null;
  const { anchor } = pending;
  pending = null;
  return anchor;
}

// After the switch, scroll so the reading line falls on the same block as
// before. Late content (dynamic sections, fonts) can move it, so it is
// corrected on the next frames too, and it stops as soon as the visitor
// scrolls or the position holds.
function useRestoreReadingPosition(pathname: string) {
  useLayoutEffect(() => {
    const anchor = takeAnchor(pathname);
    if (!anchor) return;

    let frame = 0;
    let frames = 0;
    let stable = 0;
    const stop = () => {
      cancelAnimationFrame(frame);
      for (const type of ["wheel", "touchstart", "keydown", "pointerdown"]) {
        window.removeEventListener(type, stop);
      }
    };
    const apply = () => {
      const root = main();
      if (!root) return stop();
      const delta = scrollDelta(root, anchor, readingLine());
      if (Math.abs(delta) > 1) {
        window.scrollTo({ top: window.scrollY + delta, behavior: "instant" });
        stable = 0;
      } else {
        stable++;
      }
      if (++frames < 60 && stable < 10) frame = requestAnimationFrame(apply);
      else stop();
    };
    for (const type of ["wheel", "touchstart", "keydown", "pointerdown"]) {
      window.addEventListener(type, stop, { passive: true });
    }
    apply();
    return stop;
  }, [pathname]);
}

// app/[lang]: links to the same page in each language, so crawlers and
// visitors without JavaScript can follow them. The click also stores the
// choice in the language cookie and keeps the reading position and the
// current #section.
function PathSwitcher() {
  const { language, setLanguage, t } = useTranslation();
  const router = useRouter();
  const pathname = usePathname();
  const route: RouteKey = parsePath(pathname)?.route ?? { page: "home" };
  useRestoreReadingPosition(pathname);

  const onClick = (
    event: MouseEvent<HTMLAnchorElement>,
    lang: (typeof LANGS)[number],
    href: string,
  ) => {
    setLanguage(lang);
    if (lang === language) return;
    // A new tab or window keeps the plain link.
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }
    const root = main();
    if (!root) return;
    event.preventDefault();
    rememberAnchor(href, captureAnchor(root, readingLine()));
    // scroll: false keeps the scroll where it is instead of jumping to the
    // top; useRestoreReadingPosition then fixes the small difference
    // between the two languages.
    router.push(`${href}${window.location.hash}`, { scroll: false });
  };

  return (
    <div
      role="group"
      aria-label={t.nav.languageSwitcher}
      className="flex rounded-full border border-border p-0.5 font-mono-tech text-xs"
    >
      {LANGS.map((lang) => {
        const href = pathFor(route, lang);
        return (
          <Link
            key={lang}
            href={href}
            hrefLang={lang}
            lang={lang}
            onClick={(event) => onClick(event, lang, href)}
            aria-current={language === lang ? "page" : undefined}
            className={`inline-flex items-center justify-center ${className(language === lang)}`}
          >
            {lang.toUpperCase()}
          </Link>
        );
      })}
    </div>
  );
}

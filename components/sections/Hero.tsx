"use client";

import { FiArrowDownRight, FiArrowUpRight, FiFileText } from "react-icons/fi";
import { useTranslation } from "@/lib/i18n/context";
import { cvHref } from "@/content/portfolio";
import { BackgroundLetter } from "@/components/shared/BackgroundLetter";
import { HeroFan, HeroShowcase } from "./HeroProjects";

// The hero's letter G sits behind the headline, on the text side and fainter
// than the other sections' letters, so it never crosses the project images
// (docs/architecture.md, section 14).
export function Hero() {
  const { t, language } = useTranslation();

  const availability = (compact: boolean) => (
    <p
      className={`inline-flex items-center gap-2.5 rounded-full border border-[#91c6a4]/45 bg-[#91c6a4]/10 font-medium text-foreground ${compact ? "px-3 py-1.5 text-[0.8125rem]" : "px-4 py-2 text-sm"}`}
    >
      <span aria-hidden="true" className="size-2 rounded-full bg-[#91c6a4]" />
      {t.hero.availability}
    </p>
  );

  const resume = (className: string) => (
    <a
      href={cvHref(language)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.hero.cvLabel}
      className={`button-outline ${className}`}
    >
      <FiFileText aria-hidden="true" className="size-4 shrink-0" />
      {t.common.viewResume}
    </a>
  );

  return (
    <section id="top" className="hero section-shell relative isolate">
      <BackgroundLetter letter="G" side="left" position="top" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-20 h-72 w-72 rounded-full bg-secondary/15 blur-[100px]"
      />
      <div className="relative lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-center lg:gap-14">
        <div className="hero-text">
          <p className="hero-eyebrow eyebrow flex flex-wrap items-center gap-x-5 gap-y-2 text-muted-foreground">
            <span className="text-foreground">Gerardo Martínez Monge</span>
            <span>Liberia, Costa Rica</span>
          </p>
          <h1 className="hero-title font-display leading-[1.06] tracking-[-0.045em]">
            {t.hero.titleLine1}
            <br />
            <span className="text-accent">{t.hero.titleLine2}</span>
          </h1>
          {/* Small screens: availability and résumé right under the headline,
              then the projects. "View projects" and "Get in touch" come later;
              the mobile dock links to both. */}
          <div className="hero-quick flex flex-wrap items-center gap-x-4 gap-y-2 lg:hidden">
            {availability(true)}
            {resume("min-h-11")}
          </div>
          <div className="lg:hidden">
            <HeroFan />
          </div>
          {/* Live demos of Libra, Obsidian Library and Selvática (checked on
              2026-11-14). The tests figure is rounded down to the hundred: Libra
              CI run 43719700014 of 2026-11-15 ran 718 (695 + 23 unique tests);
              content/libra-figures.test.ts keeps both figures in step. */}
          <p className="mt-6 font-mono-tech text-sm text-muted-foreground">
            {t.hero.proof}
          </p>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {t.hero.intro}
          </p>
          {/* The cookie banner waits until this block, the last of the hero's
              actions, has scrolled out of view (lib/consent-banner.ts). */}
          <div data-consent-anchor>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a href="#proyectos" className="button-primary">
                {t.hero.viewProjects}{" "}
                <FiArrowDownRight aria-hidden="true" className="size-4 shrink-0" />
              </a>
              <a href="#contacto" className="button-text">
                {t.hero.talk}{" "}
                <FiArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
              </a>
              <span className="hidden lg:inline-flex">{resume("")}</span>
            </div>
            <div className="mt-6 hidden lg:block">{availability(false)}</div>
          </div>
        </div>
        <div className="hero-showcase-wrap hidden lg:block">
          <HeroShowcase />
        </div>
      </div>
    </section>
  );
}

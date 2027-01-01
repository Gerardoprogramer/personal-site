"use client";

import Image from "next/image";
import Link from "next/link";
import type { ComponentProps } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import {
  coverSrc,
  explorationProjects,
  featuredProjects,
} from "@/content/projects";
import { caseLabels, projectsContent } from "@/lib/i18n/projects.content";
import { useTranslation } from "@/lib/i18n/context";
import { BackgroundLetter } from "@/components/shared/BackgroundLetter";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { PendingImage } from "@/components/projects/PendingImage";
import { useReveal } from "@/lib/use-reveal";

// A link that fades up the first time it scrolls into view (see useReveal).
function RevealLink({
  delayMs = 0,
  ...props
}: ComponentProps<typeof Link> & { delayMs?: number }) {
  const ref = useReveal<HTMLAnchorElement>(delayMs);
  return <Link ref={ref} {...props} />;
}

export function Projects() {
  const { language, t, href } = useTranslation();
  const labels = caseLabels[language];
  return (
    <section id="proyectos" className="section-shell relative isolate pb-24">
      <BackgroundLetter letter="E" side="left" position="top" />
      <div className="mb-10 flex flex-wrap items-end justify-between gap-5 border-t border-border pt-8">
        <SectionHeader
          index="01"
          size="lg"
          compact
          eyebrow={labels.selected}
          title={t.projectsSection.title}
        />
        <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
          {t.projectsSection.description}
        </p>
      </div>
      <div className="grid gap-8 md:grid-cols-2">
        {featuredProjects.map((project, index) => {
          const copy = projectsContent[language][project.slug];
          return (
            <RevealLink
              key={project.slug}
              // The two cards that share a row enter one after the other.
              delayMs={index === 2 ? 80 : 0}
              href={href({ page: "project", slug: project.slug })}
              className={`group block min-w-0 ${index === 0 ? "md:col-span-2" : ""}`}
            >
              <div
                className={`relative overflow-hidden rounded-xl border border-white/10 p-4 sm:p-7 ${project.cover ? "pb-0 sm:pb-0" : ""} ${index === 0 ? "md:px-16 md:pt-10" : ""}`}
                style={{ backgroundColor: project.surface }}
              >
                <div
                  className="mb-4 flex items-center justify-between gap-3 font-mono-tech text-xs"
                  style={{ color: project.color }}
                >
                  <span>
                    {String(index + 1).padStart(2, "0")} / {project.name}
                  </span>
                  <FiArrowUpRight
                    aria-hidden="true"
                    className="size-5 shrink-0 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 group-focus-visible:translate-x-1 group-focus-visible:-translate-y-1"
                  />
                </div>
                {project.cover ? (
                  <div
                    className={`overflow-hidden rounded-t-lg border border-white/10 bg-background shadow-2xl transition-transform duration-500 group-hover:-translate-y-1 group-focus-visible:-translate-y-1 ${index === 0 ? "" : "aspect-video"}`}
                    style={
                      index === 0
                        ? {
                            aspectRatio: `${project.cover.width} / ${project.cover.height}`,
                          }
                        : undefined
                    }
                  >
                    <Image
                      src={coverSrc(project.cover, language)}
                      alt={copy.coverAlt ?? project.name}
                      width={project.cover.width}
                      height={project.cover.height}
                      loading={index === 0 ? "eager" : "lazy"}
                      sizes={
                        index === 0
                          ? "(max-width: 768px) calc(100vw - 4.75rem), 1000px"
                          : "(max-width: 768px) 90vw, 540px"
                      }
                      // The lead card's frame takes the image's own ratio. The
                      // other two share a 16:9 frame so their text lines up;
                      // the image fills it from the top (La Central is 16:9,
                      // Obsidian loses only the empty band at its bottom).
                      className={
                        index === 0
                          ? "h-auto w-full"
                          : "h-full w-full object-cover object-top"
                      }
                    />
                  </div>
                ) : (
                  <PendingImage
                    label={`/projects/${project.slug}-cover.png`}
                    className="mb-4 sm:mb-7"
                  />
                )}
              </div>
              <div
                className={`py-6 ${index === 0 ? "md:grid md:grid-cols-2 md:gap-10" : ""}`}
              >
                <div>
                  <p className="meta mb-2">
                    {copy.category}
                  </p>
                  <h3 className="font-display text-3xl tracking-tight sm:text-4xl">
                    {project.name}
                  </h3>
                </div>
                <div>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground md:text-base">
                    {copy.summary}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
                    <span className="text-muted-foreground">
                      {(index === 0
                        ? project.stack
                        : project.stack.slice(0, 4)
                      ).join(" · ")}
                    </span>
                    <span
                      className="inline-flex min-h-8 items-center gap-2"
                      style={{ color: project.color }}
                    >
                      {labels.view}
                      <FiArrowUpRight
                        aria-hidden="true"
                        className="size-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-focus-visible:translate-x-0.5 group-focus-visible:-translate-y-0.5"
                      />
                    </span>
                  </div>
                </div>
              </div>
            </RevealLink>
          );
        })}
      </div>
      {explorationProjects.length > 0 && (
        <div className="mt-8 border-t border-border pt-8">
          <h3 className="eyebrow mb-6 text-muted-foreground">
            {t.projectsSection.explorations}
          </h3>
          <ul className="grid gap-10">
            {explorationProjects.map((project) => {
              const copy = projectsContent[language][project.slug];
              return (
                <li key={project.slug}>
                  {/* The whole card is one link: the three images, the name
                      and the summary. Only the cover carries alt text; the
                      phone and the detail are decorative next to it. */}
                  <RevealLink
                    href={href({ page: "project", slug: project.slug })}
                    className="group block rounded-xl"
                  >
                    <div
                      className="rounded-xl border border-white/10 p-4 sm:p-7"
                      style={{ backgroundColor: project.surface }}
                    >
                      <div className="grid grid-cols-2 gap-3 md:grid-cols-[2.1fr_0.62fr_0.95fr] md:gap-4">
                        {project.cover && (
                          <div className="relative col-span-2 aspect-[1.44/1] overflow-hidden rounded-lg border border-white/10 md:col-span-1">
                            <Image
                              src={coverSrc(project.cover, language)}
                              alt={copy.coverAlt ?? project.name}
                              fill
                              sizes="(max-width: 767px) calc(100vw - 4.5rem), (max-width: 1279px) 55vw, 600px"
                              className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02] group-focus-visible:scale-[1.02]"
                            />
                          </div>
                        )}
                        {project.phone && (
                          <div className="relative aspect-[0.79] overflow-hidden rounded-xl border-4 border-[#07080c] outline outline-1 outline-white/15 md:aspect-auto md:rounded-2xl">
                            <Image
                              src={coverSrc(project.phone, language)}
                              alt=""
                              fill
                              sizes="(max-width: 767px) calc(50vw - 2.75rem), 180px"
                              className="object-cover object-[center_45%] md:object-top"
                            />
                          </div>
                        )}
                        {project.detail && (
                          <div className="relative aspect-[0.79] overflow-hidden rounded-lg border border-white/10 md:aspect-auto">
                            <Image
                              src={coverSrc(project.detail, language)}
                              alt=""
                              fill
                              sizes="(max-width: 767px) calc(50vw - 2.75rem), 280px"
                              className="object-cover"
                            />
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="pt-6 md:grid md:grid-cols-2 md:gap-10">
                      <div>
                        <p className="meta mb-2">{copy.category}</p>
                        <p className="font-display text-3xl tracking-tight sm:text-4xl">
                          {project.name}
                        </p>
                      </div>
                      <div>
                        <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground md:mt-1 md:text-base">
                          {copy.summary}
                        </p>
                        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
                          <span className="text-muted-foreground">
                            {project.stack.join(" · ")}
                          </span>
                          <span
                            className="inline-flex min-h-8 items-center gap-2"
                            style={{ color: project.color }}
                          >
                            {labels.view}
                            <FiArrowUpRight
                              aria-hidden="true"
                              className="size-4 shrink-0 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 group-focus-visible:translate-x-1 group-focus-visible:-translate-y-1"
                            />
                          </span>
                        </div>
                      </div>
                    </div>
                  </RevealLink>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </section>
  );
}

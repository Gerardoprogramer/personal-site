"use client";

import Link from "next/link";
import { FiArrowLeft, FiArrowUpRight } from "react-icons/fi";
import { projectDemo, projects, type Project } from "@/content/projects";
import { projectsContent, caseLabels } from "@/lib/i18n/projects.content";
import { useTranslation } from "@/lib/i18n/context";
import { ProjectImage } from "./ProjectImage";
import { ProjectFeature } from "./ProjectFeature";
import { PendingImage } from "./PendingImage";
import { AiPractice } from "./AiPractice";

export function ProjectCaseStudy({ project }: { project: Project }) {
  const { language, href } = useTranslation();
  const copy = projectsContent[language][project.slug];
  const labels = caseLabels[language];
  const demo = projectDemo(project, language);
  const coverText = project.cover?.id
    ? copy.images?.[project.cover.id]
    : undefined;
  const next =
    projects[
      (projects.findIndex((p) => p.slug === project.slug) + 1) % projects.length
    ];
  return (
    <article className="section-shell pb-20 pt-28 sm:pt-36">
      <Link
        href={`${href({ page: "home" })}#proyectos`}
        className="button-text text-muted-foreground"
      >
        <FiArrowLeft aria-hidden="true" className="size-4 shrink-0" />
        {labels.back}
      </Link>
      <header className="pb-10 pt-8 sm:pb-14">
        <p className="eyebrow mb-4" style={{ color: project.color }}>
          {copy.category}
        </p>
        <p className="mb-5 font-display text-2xl text-muted-foreground">
          {project.name}
        </p>
        <h1 className="max-w-4xl font-display text-[clamp(2.5rem,6vw,5rem)] leading-[1.07] tracking-[-0.035em]">
          {copy.headline}
        </h1>
        <p className="mt-7 max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          {copy.introduction}
        </p>
        {(demo || project.repositories.length > 0) && (
          <div className="mt-7 flex flex-wrap gap-3">
            {demo && (
              <a
                href={demo}
                target="_blank"
                rel="noopener noreferrer"
                className="button-primary"
              >
                {labels.demo}
                <FiArrowUpRight
                  aria-hidden="true"
                  className="size-4 shrink-0"
                />
              </a>
            )}
            {project.repositories.map((repo) => (
              <a
                key={repo.href}
                href={repo.href}
                target="_blank"
                rel="noopener noreferrer"
                className="button-outline"
              >
                {labels.code} · {repo.label}
                <FiArrowUpRight
                  aria-hidden="true"
                  className="size-4 shrink-0"
                />
              </a>
            ))}
          </div>
        )}
      </header>
      {project.cover ? (
        <ProjectImage
          src={project.cover.src}
          alt={copy.coverAlt ?? project.name}
          width={project.cover.width}
          height={project.cover.height}
          eager
          description={coverText?.description}
          caption={
            coverText?.caption ??
            (project.slug === "obsidian-library"
              ? language === "es"
                ? "Página de presentación · Captura de la demo publicada."
                : "Landing page · Screenshot of the live demo."
              : `${project.name} · ${labels.screen}`)
          }
        />
      ) : (
        <PendingImage
          label={`${project.name} · /projects/${project.slug}-cover.png`}
        />
      )}
      <dl className="mt-8 grid gap-6 border-b border-border pb-8 sm:grid-cols-[1.3fr_1fr_auto]">
        {copy.role && (
          <div>
            <dt className="eyebrow mb-2 text-muted-foreground">
              {labels.role}
            </dt>
            <dd className="max-w-sm text-sm leading-relaxed">{copy.role}</dd>
          </div>
        )}
        <div>
          <dt className="eyebrow mb-2 text-muted-foreground">
            {labels.status}
          </dt>
          <dd className="text-sm leading-relaxed">
            {copy.status}
            {copy.statusNote && (
              <span className="mt-2 block max-w-md text-muted-foreground">
                {copy.statusNote}
              </span>
            )}
          </dd>
        </div>
        <div>
          <dt className="eyebrow mb-2 text-muted-foreground">{labels.year}</dt>
          <dd className="text-sm">{project.year}</dd>
        </div>
      </dl>
      <section className="grid gap-6 py-16 sm:py-20 md:grid-cols-[1fr_1.5fr] md:gap-16">
        <div>
          <p className="eyebrow mb-4" style={{ color: project.color }}>
            {labels.challenge}
          </p>
          {copy.challenge && (
            <h2 className="font-display text-3xl sm:text-4xl">
              {copy.challenge}
            </h2>
          )}
        </div>
        <p className="text-base leading-8 text-muted-foreground">
          {copy.challengeBody}
        </p>
      </section>
      <ProjectFeature slug={project.slug} />
      <section className="py-16 sm:py-20">
        <p className="eyebrow mb-5" style={{ color: project.color }}>
          {labels.decisions}
        </p>
        <div className="grid gap-x-12 sm:grid-cols-2">
          {copy.decisions.map((decision, index) => (
            <div key={decision.title} className="border-t border-border py-7">
              <span className="font-mono-tech text-xs text-muted-foreground">
                0{index + 1}
              </span>
              <h2 className="mb-4 mt-3 font-display text-2xl">
                {decision.title}
              </h2>
              <p className="text-sm leading-7 text-muted-foreground">
                {decision.body}
              </p>
            </div>
          ))}
        </div>
      </section>
      {project.gallery && copy.images && (
        <div className="mb-16">
          {copy.galleryNote && (
            <p className="eyebrow mb-5 text-muted-foreground">
              {copy.galleryNote}
            </p>
          )}
          <div className="grid gap-8 md:grid-cols-2">
            {project.gallery.map((shot, index) => {
              const text = copy.images?.[shot.id];
              if (!text) return null;
              const wide = index === 0;
              return (
                <div key={shot.id} className={wide ? "md:col-span-2" : ""}>
                  <ProjectImage
                    src={shot.src}
                    alt={text.alt}
                    width={shot.width}
                    height={shot.height}
                    full={shot.full}
                    description={text.description}
                    caption={text.caption}
                    sizes={
                      wide
                        ? "(max-width: 768px) 92vw, 1120px"
                        : "(max-width: 768px) 92vw, 560px"
                    }
                  />
                </div>
              );
            })}
          </div>
        </div>
      )}
      <section className="border-y border-border py-10">
        <h2 className="eyebrow mb-8" style={{ color: project.color }}>
          {labels.evidence}
        </h2>
        <div className="grid gap-7 sm:grid-cols-3">
          {copy.evidence.map((item) => (
            <div key={item.label}>
              <p
                className="font-display text-5xl"
                style={{ color: project.color }}
              >
                {item.value}
              </p>
              <p className="mt-3 max-w-xs text-sm text-muted-foreground">
                {item.label}
              </p>
            </div>
          ))}
        </div>
        {copy.evidenceList && (
          <ul className="mt-10 max-w-3xl list-disc space-y-3 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-border">
            {copy.evidenceList.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}
        <p className="mt-8 max-w-3xl text-xs leading-relaxed text-muted-foreground">
          {copy.evidenceNote}
          {copy.evidenceSource && (
            <>
              {" "}
              <a
                href={copy.evidenceSource.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-foreground underline underline-offset-4 hover:text-accent"
              >
                {copy.evidenceSource.label}
                <FiArrowUpRight aria-hidden="true" className="size-3.5 shrink-0" />
              </a>
            </>
          )}
        </p>
      </section>
      {project.slug === "libra" && <AiPractice />}
      <section className="grid gap-10 py-12 md:grid-cols-[1fr_1.5fr]">
        <div>
          <h2 className="eyebrow mb-5 text-muted-foreground">{labels.stack}</h2>
          <ul className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <li
                key={tech}
                className="rounded-full border border-border px-3 py-2 text-xs"
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="eyebrow mb-5 text-muted-foreground">{labels.scope}</h2>
          <p className="text-sm leading-7 text-muted-foreground">
            {copy.scope}
          </p>
        </div>
      </section>
      {copy.closing && (
        <p className="max-w-3xl py-8 font-display text-2xl leading-relaxed sm:text-3xl">
          {copy.closing}
        </p>
      )}
      <div className="mt-10 grid gap-8 border-t border-border pt-10 sm:grid-cols-2">
        <Link
          href={href({ page: "project", slug: next.slug })}
          className="group"
        >
          <p className="eyebrow mb-3 text-muted-foreground">{labels.next}</p>
          <span className="inline-flex items-center gap-3 font-display text-3xl group-hover:text-accent">
            {next.name}
            <FiArrowUpRight aria-hidden="true" className="size-6 shrink-0" />
          </span>
        </Link>
        <div className="sm:text-right">
          <p className="mb-3 text-sm text-muted-foreground">{labels.contact}</p>
          <Link href={`${href({ page: "home" })}#contacto`} className="button-outline">
            {labels.contactAction}
            <FiArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
          </Link>
        </div>
      </div>
    </article>
  );
}

"use client";

import Image, { getImageProps } from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import { coverSrc, featuredProjects, type Project } from "@/content/projects";
import { projectsContent } from "@/lib/i18n/projects.content";
import { useTranslation } from "@/lib/i18n/context";

// A 1×1 transparent GIF. The <picture> below gives it to screens narrower than
// the desktop layout, so the composition's eager image is not downloaded on a
// phone, where the composition is hidden.
const EMPTY_GIF =
  "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
// Below the lg breakpoint (1024px), where the composition is hidden.
const NOT_DESKTOP = "(max-width: 1023.98px)";

function Label({ project, index }: { project: Project; index: number }) {
  const { language } = useTranslation();
  const copy = projectsContent[language][project.slug];
  return (
    <span className="hero-label">
      <span className="hero-label__name" style={{ color: project.color }}>
        {String(index + 1).padStart(2, "0")} / {project.name}
        <FiArrowUpRight aria-hidden="true" className="size-3.5 shrink-0" />
      </span>
      {copy.tagline && (
        <span className="hero-label__tagline">{copy.tagline}</span>
      )}
    </span>
  );
}

// Desktop: the three covers overlap in the right column. Libra is the largest;
// the others sit on its top and bottom corners without covering its phone.
// Hover or keyboard focus brings a cover to the front.
export function HeroShowcase() {
  const { language, t, href } = useTranslation();
  return (
    <ul aria-label={t.hero.projectsLabel} className="hero-showcase">
      {featuredProjects.map((project, index) => {
        if (!project.cover) return null;
        const src = coverSrc(project.cover, language);
        const lead = index === 0;
        const sizes = lead ? "560px" : "300px";
        const { props } = getImageProps({
          src,
          alt: "",
          width: project.cover.width,
          height: project.cover.height,
          sizes,
          // Libra's cover is the desktop LCP; the others load once laid out.
          ...(lead
            ? { loading: "eager" as const, fetchPriority: "high" as const }
            : { loading: "lazy" as const }),
        });
        return (
          <li
            key={project.slug}
            className="hero-shot"
            data-project={project.slug}
            style={{ "--i": index } as CSSProperties}
          >
            <Link
              href={href({ page: "project", slug: project.slug })}
              className="hero-shot__link"
            >
              <span
                className="hero-shot__frame"
                style={{ backgroundColor: project.surface }}
              >
                <picture>
                  <source media={NOT_DESKTOP} srcSet={EMPTY_GIF} />
                  {/* eslint-disable-next-line jsx-a11y/alt-text -- props from getImageProps carry alt="" */}
                  <img {...props} className="hero-shot__img" />
                </picture>
              </span>
              <Label project={project} index={index} />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

// Small screens: three phone screens in a fan, Libra in front. The names
// below are the links that keyboards and screen readers use; the screens are
// the same links for touch, kept out of the tab order and the accessibility
// tree so each project is announced once.
export function HeroFan() {
  const { language, t, href } = useTranslation();
  const [libra, ...rest] = featuredProjects;
  const order = [rest[0], libra, rest[1]].filter(Boolean);
  return (
    <div className="hero-fan">
      <div className="hero-fan__screens">
        {order.map((project) => {
          const image = project.phone ?? project.cover;
          if (!image) return null;
          const position =
            project === libra ? "center" : project === rest[0] ? "left" : "right";
          return (
            <Link
              key={project.slug}
              href={href({ page: "project", slug: project.slug })}
              aria-hidden="true"
              tabIndex={-1}
              className="hero-fan__screen"
              data-position={position}
              data-frame={project.phone ? "phone" : "crop"}
              style={{ backgroundColor: project.surface }}
            >
              <Image
                src={coverSrc(image, language)}
                alt=""
                width={image.width}
                height={image.height}
                // A cover in a crop frame fills its height, so it is drawn about
                // 330px wide; a phone screenshot fits the 132px frame.
                sizes={project.phone ? "132px" : "360px"}
                className="hero-fan__img"
              />
            </Link>
          );
        })}
      </div>
      <ul aria-label={t.hero.projectsLabel} className="hero-fan__names">
        {order.map((project) => (
          <li key={project.slug}>
            <Link
              href={href({ page: "project", slug: project.slug })}
              className="hero-fan__name"
            >
              {project.shortName ?? project.name}
              <FiArrowUpRight aria-hidden="true" className="size-3.5 shrink-0" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

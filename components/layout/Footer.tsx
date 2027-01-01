"use client";

import Link from "next/link";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";
import { cvFiles, cvHref, socials } from "@/content/portfolio";
import { getProfile } from "@/content/profile";
import { useNavLinks } from "@/hooks/use-nav-links";
import { useTranslation } from "@/lib/i18n/context";
import { TreeMark } from "@/components/shared/TreeMark";
import { CurrentYear } from "./CurrentYear";

// Closing of every page (redesign F8): the signature, the sections, and the
// direct channels, in the same serif-and-sans voice as the contact letter.
const linkClass =
  "inline-flex min-h-11 items-center gap-2 text-sm text-foreground/80 transition-colors hover:text-accent md:min-h-9";
const headingClass = "meta mb-3 uppercase tracking-[0.08em]";
const socialClass =
  "inline-flex size-11 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-accent hover:text-accent";

export const Footer = ({ buildYear }: { buildYear: number }) => {
  const { t, language, href } = useTranslation();
  const { links } = useNavLinks();
  const profile = getProfile(t);

  return (
    <footer className="border-t border-border bg-surface/60 pb-10 pt-14 sm:pt-16">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr] md:gap-12">
          <div>
            <div className="flex items-center gap-3">
              <TreeMark className="size-8 shrink-0 text-accent" />
              <p className="font-display text-2xl tracking-tight">
                {profile.name}
              </p>
            </div>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
              {profile.role} · {profile.location}
            </p>
            <p className="mt-2 inline-flex items-center gap-2 text-sm text-muted-foreground">
              <span aria-hidden="true" className="size-2 rounded-full bg-[#91c6a4]" />
              {t.hero.availability}
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={socials.github}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={`GitHub · ${t.common.newTab}`}
                className={socialClass}
              >
                <FaGithub className="size-4" aria-hidden="true" />
              </a>
              <a
                href={socials.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={`LinkedIn · ${t.common.newTab}`}
                className={socialClass}
              >
                <FaLinkedinIn className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <nav aria-label={t.footer.titleNav}>
            <p className={headingClass}>{t.footer.titleNav}</p>
            <ul className="grid grid-cols-2 gap-x-6 md:grid-cols-1">
              {links.map((l) => (
                <li key={l.id}>
                  <Link href={l.href} className={linkClass}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className={headingClass}>{t.footer.titleContact}</p>
            <ul>
              <li>
                <a href={socials.email} className={`${linkClass} break-all`}>
                  {profile.email}
                </a>
              </li>
              <li>
                <a
                  href={socials.whatsapp}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={`WhatsApp · ${t.common.newTab}`}
                  className={linkClass}
                >
                  WhatsApp
                  <FiArrowUpRight aria-hidden="true" className="size-3.5 shrink-0" />
                </a>
              </li>
              <li>
                <a
                  href={cvHref(language)}
                  download={cvFiles[language]}
                  className={linkClass}
                >
                  {t.contact.channels.resume} (PDF)
                </a>
              </li>
              <li>
                <Link href={href({ page: "privacy" })} className={linkClass}>
                  {t.privacy.title}
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    localStorage.removeItem("cookie-consent");
                    window.location.reload();
                  }}
                  className={`${linkClass} text-left`}
                >
                  {t.common.cookiePreferences}
                </button>
              </li>
            </ul>
          </div>
        </div>

        <p className="meta mt-12 border-t border-border pt-6">
          © <CurrentYear buildYear={buildYear} /> {profile.name} · {t.footer.builtWith}
        </p>
      </div>
    </footer>
  );
};

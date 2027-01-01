import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FiArrowLeft } from "react-icons/fi";
import es from "@/lib/i18n/es.json";
import en from "@/lib/i18n/en.json";
import type { Language } from "@/lib/i18n/lang";
import { profileStatic } from "@/content/profile";
import { JsonLd } from "@/components/seo/JsonLd";
import { personBaseJsonLd } from "@/lib/structured-data";
import { pathFor } from "@/lib/routes";
import {
  defaultOgImage,
  defaultOgImageAlt,
  languageAlternates,
  localizedUrl,
  ogLocale,
  otherLanguage,
} from "@/lib/seo";

// Shared by /es/privacidad and /en/privacy: each folder only fixes its
// language.

const dictionaries = { es, en };

export type PrivacyRouteProps = { params: Promise<{ lang: string }> };

async function check(params: PrivacyRouteProps["params"], lang: Language) {
  if ((await params).lang !== lang) notFound();
}

export async function privacyMetadata(
  params: PrivacyRouteProps["params"],
  lang: Language,
): Promise<Metadata> {
  await check(params, lang);
  const dict = dictionaries[lang].privacy;
  const canonicalUrl = localizedUrl({ page: "privacy" }, lang);
  const ogImage = defaultOgImage(lang);

  return {
    title: dict.title,
    description: dict.intro,
    alternates: {
      canonical: canonicalUrl,
      languages: languageAlternates({ page: "privacy" }),
    },
    openGraph: {
      type: "website",
      locale: ogLocale(lang),
      alternateLocale: ogLocale(otherLanguage(lang)),
      url: canonicalUrl,
      title: `${dict.title} | Gerardo Martínez Monge`,
      description: dict.intro,
      siteName: "Gerardo Martínez Monge",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: defaultOgImageAlt(lang),
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${dict.title} | Gerardo Martínez Monge`,
      description: dict.intro,
      images: [ogImage],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export async function PrivacyRoute({
  params,
  lang,
}: PrivacyRouteProps & { lang: Language }) {
  await check(params, lang);
  const t = dictionaries[lang].privacy;

  // Same voice as the case studies: serif headings, sans body text at
  // reading size, the title column beside the text on wide screens.
  return (
    <article className="section-shell pb-20 pt-28 sm:pt-36">
      <JsonLd data={personBaseJsonLd()} />
      <Link
        href={pathFor({ page: "home" }, lang)}
        className="button-text text-muted-foreground"
      >
        <FiArrowLeft aria-hidden="true" className="size-4 shrink-0" />
        {dictionaries[lang].common.backHome}
      </Link>

      <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-16">
        <header className="lg:sticky lg:top-32 lg:self-start">
          <h1 className="font-display text-4xl tracking-tight sm:text-5xl">
            {t.title}
          </h1>
          <p className="meta mt-4">{t.lastUpdated}</p>
        </header>

        <div className="max-w-2xl">
          <p className="text-lg leading-relaxed text-foreground/90">
            {t.intro}
          </p>

          <div className="mt-12 divide-y divide-border border-y border-border">
            {t.sections.map((section) => (
              <section key={section.heading} className="py-8">
                <h2 className="font-display text-2xl tracking-tight">
                  {section.heading}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                  {section.body}
                </p>
              </section>
            ))}
          </div>

          <p className="mt-8 text-base text-muted-foreground">
            {t.contact}{" "}
            <a
              href={`mailto:${profileStatic.email}`}
              className="text-foreground underline decoration-border underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
            >
              {profileStatic.email}
            </a>
          </p>
        </div>
      </div>
    </article>
  );
}

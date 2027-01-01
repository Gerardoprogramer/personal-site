import type { Metadata } from "next";
import "./globals.css";
import { fontVariables } from "@/lib/fonts";
import { notFoundCopy } from "@/lib/i18n/not-found";
import { pathFor } from "@/lib/routes";
import { TreeMark } from "@/components/shared/TreeMark";

// 404 for URLs that match no route at all (e.g. /foo/bar). With two root
// layouts, (legacy) and [lang], there is no single layout to render it in, so
// Next renders this file as a full document. It cannot know the visitor's
// language, so it shows both. Requires experimental.globalNotFound, which is
// experimental in Next.js 16.4.5.
export const metadata: Metadata = {
  title: "404 | Gerardo Martínez Monge",
  description: `${notFoundCopy.es.description} / ${notFoundCopy.en.description}`,
  robots: { index: false, follow: true },
};

export default function GlobalNotFound() {
  return (
    <html
      lang="es"
      className={`${fontVariables} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <main id="main-content" className="flex-1">
          <section className="section-shell pb-24 pt-10 sm:pt-14">
            {/* Plain anchors: this page is outside both root layouts. */}
            <a
              href={pathFor({ page: "home" }, "es")}
              aria-label="Gerardo Martínez Monge"
              className="inline-flex size-11 items-center justify-center rounded-full text-accent"
            >
              <TreeMark className="size-8" />
            </a>
            <p className="eyebrow mt-16 sm:mt-24 lg:mt-32">404</p>
            <div className="mt-8 grid gap-12 md:grid-cols-2 md:grid-rows-[auto_auto_1fr_auto] md:gap-x-0 md:gap-y-0 md:divide-x md:divide-border">
              {(["es", "en"] as const).map((lang, i) => {
                // One h1 for the page; the English half repeats it as h2.
                const Heading = i === 0 ? "h1" : "h2";
                return (
                  <div
                    key={lang}
                    lang={lang}
                    className={
                      // On wide screens both halves share the rows, so the
                      // buttons line up when the English heading wraps.
                      i === 0
                        ? "md:row-span-4 md:grid md:grid-rows-subgrid md:pr-12 lg:pr-16"
                        : "border-t border-border pt-12 md:row-span-4 md:grid md:grid-rows-subgrid md:border-t-0 md:pl-12 md:pt-0 lg:pl-16"
                    }
                  >
                    <p className="meta mb-4">{lang === "es" ? "Español" : "English"}</p>
                    <Heading className="max-w-xl font-display text-4xl tracking-tight sm:text-5xl">
                      {notFoundCopy[lang].heading}
                    </Heading>
                    <p className="mt-4 max-w-md self-start text-base md:mt-6 leading-relaxed text-muted-foreground">
                      {notFoundCopy[lang].body}
                    </p>
                    <div className="mt-8 flex flex-wrap items-center gap-4 self-end">
                      <a href={pathFor({ page: "home" }, lang)} className="button-primary">
                        {notFoundCopy[lang].home}
                      </a>
                      <a
                        href={`${pathFor({ page: "home" }, lang)}#proyectos`}
                        className="button-text"
                      >
                        {notFoundCopy[lang].projects}
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </main>
      </body>
    </html>
  );
}

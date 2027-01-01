import type { ReactNode } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CookieConsent } from "@/components/layout/CookieConsent";
import { fontVariables } from "@/lib/fonts";
import type { Language } from "@/lib/i18n/lang";
import es from "@/lib/i18n/es.json";
import en from "@/lib/i18n/en.json";

const dictionaries = { es, en };

// The <html> document shared by every root layout: fonts, header, footer and
// the cookie banner. Google Analytics is not in the document: CookieConsent
// adds it only after the visitor accepts. Each layout passes its own language
// provider.
export function SiteShell({
  lang,
  provider: Provider,
  children,
}: {
  lang: Language;
  provider: (props: { children: ReactNode }) => ReactNode;
  children: ReactNode;
}) {
  return (
    <html
      lang={lang}
      data-scroll-behavior="smooth"
      className={`${fontVariables} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <Provider>
          <a
            href="#main-content"
            className="sr-only fixed left-4 top-4 z-60 rounded bg-foreground px-5 py-3 text-background focus:not-sr-only focus:fixed"
          >
            {dictionaries[lang].common.skipToContent}
          </a>
          <Header />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          {/* Evaluated on the server, at build time for static pages. */}
          <Footer buildYear={new Date().getFullYear()} />
          <CookieConsent />
        </Provider>
      </body>
    </html>
  );
}

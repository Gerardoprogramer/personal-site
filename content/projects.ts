import type { Language } from "@/lib/i18n/lang";

export type ProjectSlug =
  | "libra"
  | "la-central"
  | "obsidian-library"
  | "selvatica";

export interface ProjectImageFile {
  src: string;
  width: number;
  height: number;
}

export interface ProjectCover {
  // One file, or one per site language when the screenshot shows text in
  // the visitor's language. Every file has the same size.
  src: string | Record<Language, string>;
  width: number;
  height: number;
  // Key of the cover's caption and long description in the project's
  // `images` text (lib/i18n/projects.content.ts), when it has them.
  id?: string;
}

// A screenshot in the case study gallery. Its alt text, long description and
// caption live in the project's `images` text under the same id.
export interface ProjectShot extends ProjectImageFile {
  id: string;
  // Uncropped version opened when the image is enlarged.
  full?: ProjectImageFile;
}

export interface Project {
  slug: ProjectSlug;
  name: string;
  // Used where space is short, such as the names under the hero's phones.
  shortName?: string;
  year: string;
  color: string;
  surface: string;
  // "featured" projects fill the main grid; "exploration" ones go to the
  // smaller Explorations list below it.
  tier: "featured" | "exploration";
  // Missing while the screenshot is pending: the image slot then shows a
  // placeholder in development and is left out in production.
  cover?: ProjectCover;
  // Phone screenshot: in the home hero on small screens (featured projects)
  // and in the Explorations card. Missing when the project has no phone view:
  // the hero then crops the cover, without a phone frame, so it does not pass
  // a desktop screen off as a phone one.
  phone?: ProjectCover;
  // A third image for the Explorations card on the home page, beside the cover
  // and the phone screenshot.
  detail?: ProjectCover;
  // Screenshots shown together after the design decisions.
  gallery?: ProjectShot[];
  stack: string[];
  // One URL, or one per site language when the demo is localized.
  demo?: string | Record<Language, string>;
  repositories: { label: string; href: string }[];
}

export const projects: Project[] = [
  {
    slug: "libra",
    name: "Libra",
    year: "2026",
    color: "#aebce6",
    surface: "#141927",
    tier: "featured",
    // Composed from the live demo browsed as a guest: catalog on desktop and
    // the sepia reader on a phone. No account or personal data appears.
    cover: {
      src: {
        es: "/projects/libra-cover-es.png",
        en: "/projects/libra-cover-en.png",
      },
      width: 2880,
      height: 1800,
    },
    // The demo's catalog as a guest, 390 px wide at 2x.
    phone: {
      src: {
        es: "/projects/libra-mobile-es.png",
        en: "/projects/libra-mobile-en.png",
      },
      width: 780,
      height: 1688,
    },
    // Versions from Libra's package.json (next 16.4.3, react 19.2.8).
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "PostgreSQL",
      "Drizzle",
      "Cloudflare R2",
    ],
    demo: {
      es: "https://www.alyvenor.com/es",
      en: "https://www.alyvenor.com/en",
    },
    repositories: [
      {
        label: "GitHub",
        href: "https://github.com/Gerardoprogramer/libra",
      },
    ],
  },
  {
    slug: "la-central",
    name: "La Central",
    year: "2026",
    color: "#91c6a4",
    surface: "#142019",
    tier: "featured",
    // Screenshots from a demo database; see the PR that added them.
    cover: {
      id: "01-pos-carrito",
      src: "/projects/la-central-01-pos-carrito.png",
      width: 2732,
      height: 1536,
    },
    gallery: [
      {
        id: "02-pos-venta-por-peso",
        src: "/projects/la-central-02-pos-venta-por-peso.png",
        width: 2732,
        height: 1536,
      },
      {
        id: "03-importar-facturas-16x9",
        src: "/projects/la-central-03-importar-facturas-16x9.png",
        width: 2732,
        height: 1536,
        full: {
          src: "/projects/la-central-03-importar-facturas.png",
          width: 3672,
          height: 3008,
        },
      },
      {
        id: "04-bitacora-16x9",
        src: "/projects/la-central-04-bitacora-16x9.png",
        width: 2732,
        height: 1536,
        full: {
          src: "/projects/la-central-04-bitacora.png",
          width: 2732,
          height: 4010,
        },
      },
    ],
    stack: [
      "React",
      "TypeScript",
      "NestJS",
      "Prisma",
      "PostgreSQL",
      "Docker",
      "Socket.IO",
      "Playwright",
      "GitHub Actions",
      "Caddy",
    ],
    repositories: [],
  },
  {
    slug: "obsidian-library",
    name: "Obsidian Library",
    shortName: "Obsidian",
    year: "2026",
    color: "#dfb978",
    surface: "#211b13",
    tier: "featured",
    cover: { src: "/projects/obsidian-library.png", width: 1440, height: 900 },
    // The demo's landing page, 390 px wide at 2x. The demo is in Spanish only.
    phone: { src: "/projects/obsidian-mobile.png", width: 780, height: 1688 },
    stack: [
      "Next.js",
      "TypeScript",
      "Java",
      "Spring Boot",
      "PostgreSQL",
      "Stripe",
    ],
    demo: "https://library.gerardomartinez.dev",
    repositories: [
      {
        label: "Frontend",
        href: "https://github.com/Gerardoprogramer/library-management-system-next",
      },
      {
        label: "Backend",
        href: "https://github.com/Gerardoprogramer/Library-Management-System",
      },
    ],
  },
  {
    slug: "selvatica",
    name: "Selvática",
    year: "2026",
    color: "#c7c59b",
    surface: "#1b211c",
    tier: "exploration",
    // Captured from the live demo at 2x without its scrollbar. The demo is in
    // Spanish only, so both site languages use the same files.
    cover: { src: "/projects/selvatica-cover.jpg", width: 2880, height: 2000 },
    phone: { src: "/projects/selvatica-mobile.jpg", width: 780, height: 1688 },
    // The hot spring photo from the demo's experiences section, cropped from
    // its 1600×1000 original so it stays sharp.
    detail: { src: "/projects/selvatica-agua.jpg", width: 820, height: 1000 },
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Motion"],
    demo: "https://selvatica.gerardomartinez.dev",
    repositories: [
      {
        label: "GitHub",
        href: "https://github.com/Gerardoprogramer/selvatica",
      },
    ],
  },
];

export const featuredProjects = projects.filter((p) => p.tier === "featured");
export const explorationProjects = projects.filter(
  (p) => p.tier === "exploration",
);

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function coverSrc(cover: ProjectCover, language: Language) {
  return typeof cover.src === "string" ? cover.src : cover.src[language];
}

export function projectDemo(project: Project, language: Language) {
  if (!project.demo) return undefined;
  return typeof project.demo === "string"
    ? project.demo
    : project.demo[language];
}

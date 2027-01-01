import { describe, expect, it } from "vitest";
import {
  captureAnchor,
  scrollDelta,
  type AnchorNode,
} from "./reading-anchor";

// A laid-out block: its top and height in page pixels. The viewport
// position is the page position minus the scroll.
interface Box {
  top: number;
  height: number;
  hidden?: boolean;
  children?: Box[];
}

function tree(box: Box, scroll: { y: number }): AnchorNode {
  return {
    children: (box.children ?? []).map((child) => tree(child, scroll)),
    getBoundingClientRect: () => ({
      top: box.top - scroll.y,
      height: box.height,
    }),
    getAttribute: (name) =>
      name === "aria-hidden" && box.hidden ? "true" : null,
  };
}

// The same page in two languages: same blocks, different heights because
// the English text is shorter.
function page(scale: number): Box {
  const h = (n: number) => Math.round(n * scale);
  const hero = { top: 0, height: h(800) };
  const projects = {
    top: hero.height,
    height: h(1600),
    children: [
      // Section letter: covers the section, decorative.
      { top: hero.height, height: h(1600), hidden: true },
      { top: hero.height, height: h(200) },
      { top: hero.height + h(200), height: h(1400) },
    ],
  };
  const contact = { top: hero.height + projects.height, height: h(900) };
  return {
    top: 0,
    height: hero.height + projects.height + contact.height,
    children: [hero, projects, contact],
  };
}

const READING_LINE = 270;

// Scroll `from` to `scrollY`, switch to `to` keeping the scroll (as the
// switcher does), and return where the reading line lands in `to`.
function switchLanguage(from: Box, to: Box, scrollY: number) {
  const scroll = { y: scrollY };
  const anchor = captureAnchor(tree(from, scroll), READING_LINE);
  const delta = scrollDelta(tree(to, scroll), anchor, READING_LINE);
  return { anchor, landedAt: scrollY + delta + READING_LINE };
}

describe("reading anchor across languages", () => {
  const es = page(1);
  const en = page(0.9);

  it("lands on the same block at the same fraction", () => {
    // Spanish reading line at page y = 1500 + 270 = 1770: the project list,
    // (1770 - 1000) / 1400 = 55% of the way through it.
    const { anchor, landedAt } = switchLanguage(es, en, 1500);
    expect(anchor.path).toEqual([1, 1]);
    expect(anchor.fraction).toBeCloseTo(0.55, 5);
    // English project list: top 720 + 180 = 900, height 1260.
    expect(landedAt).toBeCloseTo(900 + 0.55 * 1260, 5);
  });

  it("works the other way round", () => {
    const { landedAt } = switchLanguage(en, es, 1500);
    // English line at 1770: the project list (top 900, height 1260).
    const fraction = (1770 - 900) / 1260;
    // Spanish project list: top 1000, height 1400.
    expect(landedAt).toBeCloseTo(1000 + fraction * 1400, 5);
  });

  it("never anchors to the decorative letter", () => {
    const { anchor } = switchLanguage(es, en, 900);
    // Index 1 of the visible blocks is the heading or the list, not the
    // letter, which is skipped.
    expect(anchor.path[0]).toBe(1);
    expect(anchor.path[1]).toBeGreaterThanOrEqual(0);
  });

  it("keeps the top of the page at the top", () => {
    const { landedAt } = switchLanguage(es, en, 0);
    expect(landedAt).toBeCloseTo(READING_LINE * 0.9, 5);
  });

  it("prefers the text column over a sticky title beside it", () => {
    const withColumns = (scale: number): Box => ({
      top: 0,
      height: 3000 * scale,
      children: [
        { top: 0, height: 200 * scale }, // back link
        {
          top: 200 * scale,
          height: 2800 * scale,
          children: [
            // Sticky title: stuck under the header, short.
            { top: 1400, height: 300 },
            { top: 200 * scale, height: 2800 * scale },
          ],
        },
      ],
    });
    const { anchor } = switchLanguage(withColumns(1), withColumns(0.95), 1300);
    expect(anchor.path).toEqual([1, 1]);
  });

  it("falls back to the deepest block that exists", () => {
    const shallow: Box = { top: 0, height: 2000, children: [{ top: 0, height: 2000 }] };
    const scroll = { y: 500 };
    const delta = scrollDelta(
      tree(shallow, scroll),
      { path: [0, 3], fraction: 0.5 },
      READING_LINE,
    );
    // Block 0 exists, its child 3 does not: go to the top of block 0.
    expect(delta).toBe(-500 - READING_LINE);
  });
});

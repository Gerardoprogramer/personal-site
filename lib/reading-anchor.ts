// Keeps the reading position when the language changes.
//
// /es/... and /en/... render the same component tree, so the same element
// sits at the same place in both, even though text lengths (and so pixel
// offsets) differ. Before switching, the switcher records where the reading
// line falls: a path of child indices from <main> down to the deepest block
// that contains it, plus how far through that block it falls. After the
// other language renders, the same path leads to the same block, and the
// page scrolls so the reading line falls at the same fraction of it.
//
// Only what the functions below need from the DOM, so they can be tested
// without a browser.
export interface AnchorNode {
  readonly children: ArrayLike<AnchorNode>;
  getBoundingClientRect(): { top: number; height: number };
  getAttribute(name: string): string | null;
}

export interface ReadingAnchor {
  path: number[];
  fraction: number;
}

const MAX_DEPTH = 12;

// Decorative layers (the section letters) cover a whole section and carry
// no text: they are never the anchor.
function blocks(node: AnchorNode): AnchorNode[] {
  return Array.from(node.children).filter(
    (child) => child.getAttribute("aria-hidden") !== "true",
  );
}

function contains(node: AnchorNode, y: number) {
  const { top, height } = node.getBoundingClientRect();
  return height > 0 && top <= y && y < top + height;
}

// The child that holds the reading line. Side by side columns can both hold
// it (a sticky title beside the text): the tallest one is the text.
function childAt(node: AnchorNode, y: number) {
  let best = -1;
  let bestHeight = 0;
  blocks(node).forEach((child, index) => {
    if (!contains(child, y)) return;
    const { height } = child.getBoundingClientRect();
    if (height > bestHeight) {
      best = index;
      bestHeight = height;
    }
  });
  return best;
}

// y: the reading line, in viewport pixels from the top.
export function captureAnchor(root: AnchorNode, y: number): ReadingAnchor {
  const path: number[] = [];
  let node = root;
  for (let depth = 0; depth < MAX_DEPTH; depth++) {
    const index = childAt(node, y);
    if (index < 0) break;
    path.push(index);
    node = blocks(node)[index];
  }
  const { top, height } = node.getBoundingClientRect();
  const fraction = height > 0 ? Math.min(1, Math.max(0, (y - top) / height)) : 0;
  return { path, fraction };
}

// How far to scroll (a delta for window.scrollBy) so the reading line falls
// where the anchor says. Follows the path as far as it exists in this page.
export function scrollDelta(
  root: AnchorNode,
  anchor: ReadingAnchor,
  y: number,
): number {
  let node = root;
  let exact = true;
  for (const index of anchor.path) {
    const next = blocks(node)[index];
    if (!next) {
      exact = false;
      break;
    }
    node = next;
  }
  const { top, height } = node.getBoundingClientRect();
  // If the path broke off, the fraction belongs to another block: keep the
  // top of the deepest block found.
  const fraction = exact ? anchor.fraction : 0;
  return top + fraction * height - y;
}

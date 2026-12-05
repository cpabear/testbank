/**
 * Highlighting in exhibits. A highlight is kept as a run of the exhibit's text,
 * counted in characters, so it outlives the window it was made in: an exhibit
 * closed and opened again, or left for another question, shows it as before.
 *
 * It is painted with the CSS Custom Highlight API rather than by wrapping text
 * in elements, which would rewrite markup that React owns.
 */

/** Characters [start, end) of an exhibit's text. */
export type Span = readonly [start: number, end: number];

/** Adds a highlight, merged with any it overlaps or touches. Spans stay in order. */
export function addSpan(spans: readonly Span[], span: Span): Span[] {
  let [start, end] = span;
  if (end <= start) return [...spans];
  const out: Span[] = [];
  for (const s of spans) {
    if (s[1] < start || s[0] > end) {
      out.push(s);
    } else {
      start = Math.min(start, s[0]);
      end = Math.max(end, s[1]);
    }
  }
  out.push([start, end]);
  return out.sort((a, b) => a[0] - b[0]);
}

/** Removes every highlight that shares any text with the span: each goes as a whole. */
export function removeSpans(spans: readonly Span[], span: Span): Span[] {
  const [start, end] = span;
  return spans.filter(([s, e]) => e <= start || s >= end);
}

/** The name the stylesheet paints, as ::highlight(exam-highlight). */
const HIGHLIGHT_NAME = "exam-highlight";

export function canHighlight(): boolean {
  return typeof CSS !== "undefined" && "highlights" in CSS && typeof Highlight === "function";
}

/** The characters of text in root before a point. */
function offsetOf(root: Node, node: Node, offset: number): number {
  const range = document.createRange();
  range.setStart(root, 0);
  range.setEnd(node, offset);
  return range.toString().length;
}

/** The part of root's text that a range covers, or null if none of it. */
export function spanOfRange(root: Node, range: Range): Span | null {
  const all = document.createRange();
  all.selectNodeContents(root);
  const total = all.toString().length;
  const position = (node: Node, offset: number) => {
    const where = all.comparePoint(node, offset);
    return where < 0 ? 0 : where > 0 ? total : offsetOf(root, node, offset);
  };
  const start = position(range.startContainer, range.startOffset);
  const end = position(range.endContainer, range.endOffset);
  return end > start ? [start, end] : null;
}

/** A range over characters [start, end) of root's text, or null if it is shorter. */
export function rangeOfSpan(root: Node, [start, end]: Span): Range | null {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  let seen = 0;
  let started = false;
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const next = seen + (node as Text).data.length;
    if (!started && start < next) {
      range.setStart(node, start - seen);
      started = true;
    }
    if (started && end <= next) {
      range.setEnd(node, end - seen);
      return range;
    }
    seen = next;
  }
  return null;
}

/** Paints the ranges until the function it returns is called. */
export function paintHighlights(ranges: Range[]): () => void {
  let shared = CSS.highlights.get(HIGHLIGHT_NAME);
  if (!shared) {
    shared = new Highlight();
    CSS.highlights.set(HIGHLIGHT_NAME, shared);
  }
  const highlight = shared;
  for (const range of ranges) highlight.add(range);
  return () => {
    for (const range of ranges) highlight.delete(range);
  };
}

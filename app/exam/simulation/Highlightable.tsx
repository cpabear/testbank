import { type ReactNode, useEffect, useLayoutEffect, useRef, useState } from "react";

import {
  type Span,
  addSpan,
  canHighlight,
  paintHighlights,
  rangeOfSpan,
  removeSpans,
  spanOfRange,
} from "./highlight";
import { MarkerIcon, UnmarkIcon } from "./icons";

interface HighlightableProps {
  highlights: readonly Span[];
  onChange: (highlights: Span[]) => void;
  children: ReactNode;
}

interface Menu {
  span: Span;
  /** Where the selection ends, in the viewport. */
  x: number;
  top: number;
  bottom: number;
}

/** Room the menu needs above a selection; with less, it opens below. */
const MENU_HEIGHT = 76;
const MENU_WIDTH = 170;

/**
 * Text that can be highlighted, as an exhibit's can. Selecting some of it
 * offers a small menu just above the end of the selection: Highlight, or
 * Remove Highlight, which takes away every highlight the selection touches.
 */
export function Highlightable({ highlights, onChange, children }: HighlightableProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const [menu, setMenu] = useState<Menu | null>(null);
  // Known only in the browser; the server renders no menu either way.
  const [supported, setSupported] = useState(false);

  useEffect(() => setSupported(canHighlight()), []);

  useLayoutEffect(() => {
    if (!supported) return;
    const root = rootRef.current!;
    const ranges = highlights.flatMap((span) => rangeOfSpan(root, span) ?? []);
    return paintHighlights(ranges);
  }, [highlights, supported]);

  // A selection made in this text, with the mouse or with Shift and the arrow
  // keys, brings up the menu wherever the pointer is let go.
  useEffect(() => {
    if (!supported) return;
    const offer = (event: Event) => {
      if (menuRef.current?.contains(event.target as Node)) return;
      const selection = window.getSelection();
      const root = rootRef.current;
      if (!root || !selection || selection.rangeCount === 0 || selection.isCollapsed) return;
      if (!root.contains(selection.anchorNode)) return;
      const range = selection.getRangeAt(0);
      const span = spanOfRange(root, range);
      if (!span) return;
      const rects = range.getClientRects();
      const end = rects.length > 0 ? rects[rects.length - 1] : range.getBoundingClientRect();
      setMenu({ span, x: end.right, top: end.top, bottom: end.bottom });
    };
    const onKeyUp = (event: KeyboardEvent) => {
      if (event.shiftKey || event.key === "Shift") offer(event);
    };
    document.addEventListener("pointerup", offer);
    document.addEventListener("keyup", onKeyUp);
    return () => {
      document.removeEventListener("pointerup", offer);
      document.removeEventListener("keyup", onKeyUp);
    };
  }, [supported]);

  // The menu goes away with a click elsewhere, a scroll, or Escape.
  useEffect(() => {
    if (!menu) return;
    const dismiss = () => setMenu(null);
    const onPointerDown = (event: PointerEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) dismiss();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      // Escape closes the menu, not the window it is in.
      event.stopPropagation();
      dismiss();
    };
    document.addEventListener("pointerdown", onPointerDown, true);
    document.addEventListener("scroll", dismiss, true);
    document.addEventListener("keydown", onKeyDown, true);
    window.addEventListener("resize", dismiss);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown, true);
      document.removeEventListener("scroll", dismiss, true);
      document.removeEventListener("keydown", onKeyDown, true);
      window.removeEventListener("resize", dismiss);
    };
  }, [menu]);

  const apply = (change: (highlights: readonly Span[], span: Span) => Span[]) => {
    if (!menu) return;
    onChange(change(highlights, menu.span));
    window.getSelection()?.removeAllRanges();
    setMenu(null);
  };

  const above = menu !== null && menu.top >= MENU_HEIGHT + 8;

  return (
    <>
      <div ref={rootRef}>{children}</div>
      {menu && (
        <div
          ref={menuRef}
          role="menu"
          aria-label="Highlighting"
          className="exam-highlight-menu"
          style={{
            left: Math.max(4, Math.min(menu.x, window.innerWidth - MENU_WIDTH - 4)),
            top: above ? menu.top - 2 : menu.bottom + 2,
            transform: above ? "translateY(-100%)" : undefined,
          }}
          // Pressing an item must not clear the selection it acts on.
          onMouseDown={(event) => event.preventDefault()}
        >
          <button type="button" role="menuitem" onClick={() => apply(addSpan)}>
            <MarkerIcon />
            Highlight
          </button>
          <button type="button" role="menuitem" onClick={() => apply(removeSpans)}>
            <UnmarkIcon />
            Remove Highlight
          </button>
        </div>
      )}
    </>
  );
}

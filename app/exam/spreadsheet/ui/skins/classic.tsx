/** The spreadsheet's own look: the pictures drawn for this project in icons.tsx. */
import { icon, libraryIcon } from "../icons";
import type { Skin } from "./skin";

export const classic: Skin = {
  name: "classic",
  icon,
  library: {
    autosum: libraryIcon("Σ", true),
    financial: libraryIcon("$"),
    logical: libraryIcon("?"),
    text: libraryIcon("A"),
    date: libraryIcon("31"),
    lookup: libraryIcon("↗"),
    math: libraryIcon("π"),
    more: libraryIcon("…"),
  },
  glyph: {
    bold: <span className="ss-glyph ss-glyph--bold">B</span>,
    italic: <span className="ss-glyph ss-glyph--italic">I</span>,
    underline: <span className="ss-glyph ss-glyph--underline">U</span>,
    doubleUnderline: <span className="ss-glyph ss-glyph--double">D</span>,
    grow: (
      <span className="ss-glyph ss-glyph--grow">
        A<i>▲</i>
      </span>
    ),
    shrink: (
      <span className="ss-glyph ss-glyph--shrink">
        A<i>▼</i>
      </span>
    ),
    fontColor: "A",
    percent: <span className="ss-glyph ss-glyph--percent">%</span>,
    comma: <span className="ss-glyph ss-glyph--comma">,</span>,
  },
  chrome: {
    cancel: (
      <svg viewBox="0 0 12 12" aria-hidden="true">
        <path d="M2 2l8 8M10 2l-8 8" />
      </svg>
    ),
    accept: (
      <svg viewBox="0 0 12 12" aria-hidden="true">
        <path d="M1.5 6.5l3 3 6-7" />
      </svg>
    ),
    fx: (
      <>
        <i>f</i>x
      </>
    ),
    earlierSheets: (
      <svg viewBox="0 0 8 8" aria-hidden="true">
        <path d="M6 0v8L1 4z" />
      </svg>
    ),
    laterSheets: (
      <svg viewBox="0 0 8 8" aria-hidden="true">
        <path d="M2 0v8l5-4z" />
      </svg>
    ),
    addSheet: (
      <svg viewBox="0 0 16 16" aria-hidden="true">
        <circle cx="8" cy="8" r="6.5" />
        <path d="M8 4.5v7M4.5 8h7" />
      </svg>
    ),
    zoomOut: (
      <svg viewBox="0 0 12 12" aria-hidden="true">
        <path d="M0 6h12" />
      </svg>
    ),
    zoomIn: (
      <svg viewBox="0 0 12 12" aria-hidden="true">
        <path d="M0 6h12M6 0v12" />
      </svg>
    ),
    launcher: (
      <svg viewBox="0 0 10 10" aria-hidden="true">
        <path d="M1 1h4M1 1v4M9 9H5.5M9 9V5.5M9 9L4 4" />
      </svg>
    ),
  },
};

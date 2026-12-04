/**
 * Turning a cell's fill (a color, a pattern over it, or a shade into a second
 * color) into the CSS that paints it.
 */
import type { CellStyle, PatternKind } from "../engine/workbook";

export const PATTERNS: { kind: PatternKind; label: string }[] = [
  { kind: "gray75", label: "75% Gray" },
  { kind: "gray50", label: "50% Gray" },
  { kind: "gray25", label: "25% Gray" },
  { kind: "gray12", label: "12.5% Gray" },
  { kind: "horizontal", label: "Horizontal Stripe" },
  { kind: "vertical", label: "Vertical Stripe" },
  { kind: "down", label: "Reverse Diagonal Stripe" },
  { kind: "up", label: "Diagonal Stripe" },
  { kind: "grid", label: "Thin Grid" },
];

function patternCss(kind: PatternKind, ink: string): string {
  const dots = (size: number, step: number) => `radial-gradient(${ink} ${size}px, transparent ${size + 0.4}px) 0 0 / ${step}px ${step}px`;
  const stripes = (angle: number) => `repeating-linear-gradient(${angle}deg, ${ink} 0 1px, transparent 1px 4px)`;
  switch (kind) {
    case "gray75":
      return dots(1.3, 3);
    case "gray50":
      return dots(1, 3);
    case "gray25":
      return dots(0.8, 4);
    case "gray12":
      return dots(0.7, 6);
    case "horizontal":
      return stripes(0);
    case "vertical":
      return stripes(90);
    case "down":
      return stripes(45);
    case "up":
      return stripes(135);
    case "grid":
      return `${stripes(0)}, ${stripes(90)}`;
  }
}

const TOWARD = { horizontal: "to right", vertical: "to bottom", down: "to bottom right", up: "to top right" } as const;

/** The CSS `background` of a cell, or undefined for one with no fill at all. */
export function fillCss(style: CellStyle): string | undefined {
  if (style.gradient) {
    return `linear-gradient(${TOWARD[style.gradient.direction]}, ${style.fill ?? "#ffffff"}, ${style.gradient.to})`;
  }
  if (style.pattern) return `${patternCss(style.pattern.kind, style.pattern.color)}, ${style.fill ?? "#ffffff"}`;
  return style.fill;
}

/** Whether a cell paints over the gridlines under it. */
export function hasFill(style: CellStyle): boolean {
  return style.fill !== undefined || style.pattern !== undefined || style.gradient !== undefined;
}

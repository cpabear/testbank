/**
 * Icons for simulations, drawn for this project. Each takes its color from
 * `currentColor`.
 */
import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const base = { "aria-hidden": true, focusable: false } as const;

/** A sheet of paper with a turned corner: an exhibit. */
export function ExhibitIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 15 18" width="15" height="18" {...base} {...props}>
      <path
        d="M1.2 0.9h12.6v11.3l-4.6 4.9h-8z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path d="M9.2 17.1v-4.9h4.6z" fill="currentColor" />
      <path
        d="M3.6 4.3h7.8M3.6 6.7h7.8M3.6 9.1h7.8M3.6 11.5h3.6"
        stroke="currentColor"
        strokeWidth="1.1"
      />
    </svg>
  );
}

/** Two windows, one over the corner of the other. */
export function CascadeIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 26 26" width="26" height="26" {...base} {...props}>
      <path d="M2 2h15v15H2z" fill="none" stroke="currentColor" strokeWidth="2" />
      <path
        d="M9 9h15v15H9z"
        fill="var(--exam-sim-bar, #fbfbfb)"
        stroke="currentColor"
        strokeWidth="2"
      />
    </svg>
  );
}

/** Four windows side by side. */
export function TileIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" {...base} {...props}>
      <path
        d="M1 1h9.5v9.5H1zM13.5 1H23v9.5h-9.5zM1 13.5h9.5V23H1zM13.5 13.5H23V23h-9.5z"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />
    </svg>
  );
}

const LIST_ROWS =
  "M5.6 4.7h1.9v1.9H5.6zM9 4.9h5.6v1.5H9zM5.6 8h1.9v1.9H5.6zM9 8.2h5.6v1.5H9zM5.6 11.3h1.9v1.9H5.6zM9 11.5h5.6V13H9z";

/** A list to choose from. */
export function OptionListIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 19 18" width="19" height="18" {...base} {...props}>
      <rect x="0.5" y="0.5" width="18" height="17" rx="2.6" fill="currentColor" />
      <path d={LIST_ROWS} fill="#fff" transform="translate(-0.6 0)" />
    </svg>
  );
}

/** Digits to type. */
export function NumericIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 19 18" width="19" height="18" {...base} {...props}>
      <rect x="0.5" y="0.5" width="18" height="17" rx="2.6" fill="currentColor" />
      <text
        x="9.5"
        y="12.6"
        textAnchor="middle"
        fontFamily='"Roboto Condensed", "Arial Narrow", sans-serif'
        fontSize="10"
        fontWeight="700"
        fill="#fff"
      >
        123
      </text>
    </svg>
  );
}

/** A tag hanging off a stretch of text: a list while open, a check once answered. */
export function ReviewTagIcon({ answered, ...props }: IconProps & { answered: boolean }) {
  return (
    <svg viewBox="0 0 24 18" width="24" height="18" {...base} {...props}>
      <path
        d="M7.4 0.5h14a2.1 2.1 0 0 1 2.1 2.1v12.8a2.1 2.1 0 0 1-2.1 2.1h-14L0.6 9z"
        fill="currentColor"
      />
      {answered ? (
        <path d="M9.6 9.3l3.4 3.4 6.2-7.6" fill="none" stroke="#fff" strokeWidth="2.2" />
      ) : (
        <path d={LIST_ROWS} fill="#fff" transform="translate(4.6 0)" />
      )}
    </svg>
  );
}

/** The corner a window is resized by. */
export function GripIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 12 12" width="12" height="12" {...base} {...props}>
      <path d="M11 3L3 11M11 7l-4 4" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

/** A marker pen, drawing a line under itself. */
export function MarkerIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" {...base} {...props}>
      <path
        d="M10.5 1.5l4 4-7.5 7.5H3v-4z M9 3l4 4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path d="M1 15h14" stroke="#e0c000" strokeWidth="2" />
    </svg>
  );
}

/** A marker pen, struck through. */
export function UnmarkIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" {...base} {...props}>
      <path
        d="M10.5 1.5l4 4-7.5 7.5H3v-4z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path d="M1.5 1.5l13 13" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

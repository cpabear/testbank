/**
 * Pictures that no icon set has, drawn for this project on the same 24-unit
 * grid with round ends, so they sit beside Lucide, Tabler or Phosphor icons
 * and take each skin's stroke weight from the stylesheet.
 */
import type { ReactNode } from "react";

function line(body: ReactNode, className = "ss-icon ss-icon--set", size = 18) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {body}
    </svg>
  );
}

/** Text set at an angle: a tilted A over an arrow that climbs to the right. */
export const orientation = line(
  <>
    <g transform="rotate(-40 9 9)">
      <path d="M4.5 13.5 9 3.5l4.5 10M6.2 10h5.6" />
    </g>
    <path d="M9 21 20 10M14.5 10H20v5.5" />
  </>,
);

/** A U over two lines. */
export const doubleUnderline = line(
  <>
    <path d="M7 3.5v5.5a5 5 0 0 0 10 0V3.5" />
    <path d="M5 18h14M5 21.5h14" />
  </>,
);

/** "0,0": the thousands separator between two digits. */
export const comma = line(
  <>
    <rect x="2.5" y="6" width="5.5" height="10" rx="2.75" />
    <rect x="16" y="6" width="5.5" height="10" rx="2.75" />
    <path d="M12 15.5v1.5a2.5 2.5 0 0 1-1.6 2.3" />
  </>,
);

/** One more place after the point: .00 and an arrow to the right. */
export const decimalMore = line(
  <>
    <path d="M3 11h.01" />
    <rect x="6" y="3" width="5" height="8" rx="2.5" />
    <rect x="14" y="3" width="5" height="8" rx="2.5" />
    <path d="M6 18h13M16 15l3 3-3 3" />
  </>,
);

/** One fewer place after the point: .0 and an arrow to the left. */
export const decimalLess = line(
  <>
    <path d="M3 11h.01" />
    <rect x="6" y="3" width="5" height="8" rx="2.5" />
    <path d="M19 18H6M9 15l-3 3 3 3" />
  </>,
);

/** A capital A with an arrow beside it, up or down. */
export const grow = line(
  <>
    <path d="M3 20 8.5 5h1L15 20M5.4 14.5h7.2" />
    <path d="M19.5 11V3.5M17 6l2.5-2.5L22 6" />
  </>,
);

export const shrink = line(
  <>
    <path d="M3 20 8.5 5h1L15 20M5.4 14.5h7.2" />
    <path d="M19.5 3.5V11M17 8.5l2.5 2.5L22 8.5" />
  </>,
);

/**
 * A bear's face in a single weight of line: round ears behind a round head,
 * two eyes, and a muzzle with a nose. The ears and head are filled with the
 * color behind them, so the head hides the inner half of each ear.
 */
export function bear(className = "ss-bear", size = 16) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      width={size}
      height={size}
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="6" cy="6.8" r="2.9" fill="var(--ss-bear-fill, #fff)" />
      <circle cx="18" cy="6.8" r="2.9" fill="var(--ss-bear-fill, #fff)" />
      <path
        d="M12 4.6c4.6 0 7.8 3.4 7.8 7.7 0 4.6-3.6 7.6-7.8 7.6s-7.8-3-7.8-7.6c0-4.3 3.2-7.7 7.8-7.7z"
        fill="var(--ss-bear-fill, #fff)"
      />
      <ellipse cx="12" cy="15.3" rx="3.3" ry="2.6" fill="none" />
      <path d="M11 14.3h2l-1 1.1z" fill="currentColor" strokeWidth="1.2" />
      <circle cx="8.9" cy="11.2" r=".55" fill="currentColor" />
      <circle cx="15.1" cy="11.2" r=".55" fill="currentColor" />
    </svg>
  );
}

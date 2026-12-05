/**
 * Icons for the exam interface, drawn for this project. Each takes its color
 * from `currentColor`, so a tool button can recolor its icon with its label.
 */
import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const base = { "aria-hidden": true, focusable: false } as const;

/** The display and the keys are cut out of the body, so a shadow cast by the icon shows in them. */
export function CalculatorIcon(props: IconProps) {
  const body = "M13.4 7h24a2 2 0 0 1 2 2v33a2 2 0 0 1-2 2h-24a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2z";
  const display = "M14.4 10.5h21.3V18H14.4z";
  const keys = [22, 29.4, 36.4].flatMap((y) =>
    [16, 23.4, 30.8].map((x) => `M${x} ${y}h3.6v3.7h-3.6z`),
  );
  return (
    <svg viewBox="0 0 50 50" width="50" height="50" {...base} {...props}>
      <path d={[body, display, ...keys].join("")} fill="currentColor" fillRule="evenodd" />
      <text x="34" y="16.9" textAnchor="end" fontSize="7" fontWeight="700" fill="currentColor">
        123
      </text>
    </svg>
  );
}

export function SpreadsheetIcon(props: IconProps) {
  const cells = [14, 21.5, 28.6, 35.9].flatMap((y) => [8.8, 20.1, 31.8].map((x) => [x, y]));
  return (
    <svg viewBox="0 0 50 50" width="50" height="50" {...base} {...props}>
      <rect x="7.2" y="7" width="36" height="36" fill="currentColor" />
      {cells.map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width="9.8" height={y > 35 ? 4.8 : 5.3} fill="#fff" />
      ))}
    </svg>
  );
}

export function OverviewIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 50 50" width="50" height="50" {...base} {...props}>
      {[9, 23, 37].map((y, i) => (
        <g key={y}>
          <text
            x="5.3"
            y={y + 5.6}
            textAnchor="middle"
            fontSize="12.5"
            fontWeight="700"
            fill="currentColor"
          >
            {i + 1}
          </text>
          <rect x="13.8" y={y} width="32" height="4" fill="currentColor" />
        </g>
      ))}
    </svg>
  );
}

export function HelpIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 50 50" width="50" height="50" {...base} {...props}>
      <g transform="translate(-2.2 0) scale(1.09 1)">
        <path
          d="M14.5 17.5C14.5 10.6 19 6.5 25.4 6.5c6.3 0 10.6 3.9 10.6 9.6 0 4.300-2.200 6.700-5.200 9-2.300 1.800-3 3-3 5.400v1h-6.300v-1.700c0-4 1.400-6.200 4.600-8.600 2.300-1.700 3.300-2.900 3.300-4.900 0-2.300-1.600-3.800-4.100-3.800-2.700 0-4.300 1.800-4.400 5z"
          fill="currentColor"
        />
        <circle cx="24.7" cy="39.3" r="4" fill="currentColor" />
      </g>
    </svg>
  );
}

export function PinIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 16 22" width="16" height="22" {...base} {...props}>
      <path
        d="M8 0a8 8 0 0 0-8 8c0 5.500 6.300 12.300 8 14 1.700-1.700 8-8.500 8-14a8 8 0 0 0-8-8zm0 11a3 3 0 1 1 0-6 3 3 0 0 1 0 6z"
        fill="currentColor"
      />
    </svg>
  );
}

export function LockIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 16 20" width="16" height="20" {...base} {...props}>
      <path
        d="M4.500 8V5.500a3.500 3.500 0 0 1 7 0V8"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.200"
      />
      <rect x="1" y="8" width="14" height="11" rx="1.500" fill="currentColor" />
      <circle cx="8" cy="12.600" r="1.600" fill="#043a4e" />
      <rect x="7.300" y="13" width="1.400" height="3.200" fill="#043a4e" />
    </svg>
  );
}

export function DoneIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" width="18" height="18" {...base} {...props}>
      <circle cx="10" cy="10" r="9" fill="currentColor" />
      <path d="M5.500 10.300l3 3 6-6.500" fill="none" stroke="#043a4e" strokeWidth="2.200" />
    </svg>
  );
}

/** The reminder flag: 10 by 15, with a notch that leaves two square feet. */
export function BookmarkIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 10 15" width="10" height="15" {...base} {...props}>
      <path d="M0 0h10v15H8v-1L5 11l-3 3v1H0z" fill="currentColor" />
    </svg>
  );
}

/** The small reminder flag beside a question number: 6 by 12, cut to a notch at the foot. */
export function FlagIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 6 12" width="6" height="12" {...base} {...props}>
      <path d="M0 0h6v12L3 9 0 12z" fill="currentColor" />
    </svg>
  );
}

export function ArrowIcon({ direction, ...props }: IconProps & { direction: "left" | "right" }) {
  return (
    <svg viewBox="0 0 12 24" width="12" height="24" {...base} {...props}>
      <path d={direction === "left" ? "M12 0v24L0 12z" : "M0 0v24l12-12z"} fill="currentColor" />
    </svg>
  );
}

export function BackspaceIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 18 12" width="16" height="11" {...base} {...props}>
      <path
        d="M6 0h10.500A1.500 1.500 0 0 1 18 1.500v9a1.500 1.500 0 0 1-1.500 1.500H6L0 6z"
        fill="currentColor"
      />
      <path
        d="M8.300 3.300l5.400 5.400M13.700 3.300L8.300 8.700"
        stroke="#fafafa"
        strokeWidth="1.600"
      />
    </svg>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 17 14" width="17" height="14" {...base} {...props}>
      <path d="M1.800 7.600l4.600 4.400 8.200-10.800" fill="none" stroke="currentColor" strokeWidth="4.200" />
    </svg>
  );
}

export function CrossIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 15 15" width="15" height="15" {...base} {...props}>
      <path d="M2 2l11 11M13 2L2 13" fill="none" stroke="currentColor" strokeWidth="4.200" />
    </svg>
  );
}

/** The faint clock face behind the countdown. */
export function ClockFace(props: IconProps) {
  const ticks = Array.from({ length: 12 }, (_, i) => i * 30);
  return (
    <svg viewBox="-70 -70 140 140" width="140" height="140" {...base} {...props}>
      <circle r="60" fill="none" stroke="currentColor" strokeWidth="6" />
      {ticks.map((angle) => (
        <rect
          key={angle}
          x={angle % 90 === 0 ? -3 : -1.5}
          y="-50"
          width={angle % 90 === 0 ? 6 : 3}
          height={angle % 90 === 0 ? 16 : 12}
          fill="currentColor"
          transform={`rotate(${angle})`}
        />
      ))}
      <path d="M0 0L-12 -30M0 0L30 -34" fill="none" stroke="currentColor" strokeWidth="3" />
    </svg>
  );
}

/** A stopwatch with speed lines, for the break screen. */
export function StopwatchIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 60 48" width="60" height="48" {...base} {...props}>
      <path
        d="M2 22h12M5 28h10M8 34h8"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <circle cx="38" cy="27" r="17" fill="none" stroke="currentColor" strokeWidth="4" />
      <path d="M34 4h8M38 4v6M51 11l3-3" fill="none" stroke="currentColor" strokeWidth="4" />
      <path d="M38 27V17" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="38" cy="27" r="3" fill="currentColor" />
    </svg>
  );
}

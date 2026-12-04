/** The little pictures of the icon-set rules, drawn for this project. Icon 0 is the one the highest values get. */
import type { ReactNode } from "react";

import type { IconSetName } from "../engine/workbook";

const GREEN = "#4ea756";
const YELLOW = "#f0b532";
const RED = "#dd4b3e";
const GRAY = "#7f7f7f";
const BLACK = "#3a3a3a";
const PINK = "#f2aaa1";

const arrow = (turn: number, color: string) => <path d="M8 1.8 13.8 8H10.2v6.2H5.8V8H2.2z" fill={color} transform={`rotate(${turn} 8 8)`} />;
const dot = (color: string) => <circle cx="8" cy="8" r="6" fill={color} />;
const tick = (color: string, width = 2.2) => <path d="M4 8.4l2.8 2.8L12.2 5" fill="none" stroke={color} strokeWidth={width} />;
const cross = (color: string, width = 2.2) => <path d="M4.6 4.6l6.8 6.8M11.4 4.6l-6.8 6.8" fill="none" stroke={color} strokeWidth={width} />;
const bang = (color: string) => <path d="M8 3.6v5.6M8 11v1.8" fill="none" stroke={color} strokeWidth="2.2" />;
const STAR = "M8 1.6l1.95 4.1 4.45.55-3.3 3.05.9 4.4L8 11.5l-4 2.2.9-4.4-3.3-3.05 4.45-.55z";

function bars(filled: number, of: number): ReactNode {
  return Array.from({ length: of }, (_, index) => {
    const tall = 4 + index * (9 / (of - 1));
    return <rect key={index} x={1.5 + index * (13 / of)} y={14 - tall} width={13 / of - 1} height={tall} fill={index < filled ? "#4a78b4" : "#c9c9c9"} />;
  });
}

function pie(quarters: number): ReactNode {
  const end = (quarters / 4) * 2 * Math.PI;
  const x = 8 + 5 * Math.sin(end);
  const y = 8 - 5 * Math.cos(end);
  return (
    <>
      <circle cx="8" cy="8" r="6" fill="#fff" stroke={BLACK} />
      {quarters >= 4 ? <circle cx="8" cy="8" r="5" fill={BLACK} /> : quarters > 0 && <path d={`M8 8V3A5 5 0 ${quarters > 2 ? 1 : 0} 1 ${x} ${y}z`} fill={BLACK} />}
    </>
  );
}

function boxes(filled: number): ReactNode {
  return [0, 1, 2, 3].map((index) => (
    <rect key={index} x={index % 2 === 0 ? 2 : 8.5} y={index < 2 ? 8.5 : 2} width="5.5" height="5.5" fill={index < filled ? "#4a78b4" : "#c9c9c9"} />
  ));
}

const DRAW: Record<IconSetName, (index: number) => ReactNode> = {
  arrows3: (index) => arrow([0, 90, 180][index], [GREEN, YELLOW, RED][index]),
  arrows3Gray: (index) => arrow([0, 90, 180][index], GRAY),
  triangles3: (index) =>
    index === 0 ? <path d="M8 3l6 9.5H2z" fill={GREEN} /> : index === 1 ? <path d="M2 6.7h12v2.6H2z" fill={YELLOW} /> : <path d="M8 13 2 3.5h12z" fill={RED} />,
  arrows4: (index) => arrow([0, 45, 135, 180][index], [GREEN, YELLOW, YELLOW, RED][index]),
  arrows4Gray: (index) => arrow([0, 45, 135, 180][index], GRAY),
  arrows5: (index) => arrow([0, 45, 90, 135, 180][index], [GREEN, YELLOW, YELLOW, YELLOW, RED][index]),
  arrows5Gray: (index) => arrow([0, 45, 90, 135, 180][index], GRAY),
  lights3: (index) => dot([GREEN, YELLOW, RED][index]),
  lights3Rimmed: (index) => (
    <>
      <rect x="1.5" y="1.5" width="13" height="13" rx="2.5" fill={BLACK} />
      <circle cx="8" cy="8" r="4.4" fill={[GREEN, YELLOW, RED][index]} />
    </>
  ),
  signs3: (index) => (index === 0 ? dot(GREEN) : index === 1 ? <path d="M8 2.2 14.4 13H1.6z" fill={YELLOW} /> : <path d="M8 1.6 14.4 8 8 14.4 1.6 8z" fill={RED} />),
  lights4: (index) => dot([GREEN, YELLOW, RED, BLACK][index]),
  redToBlack4: (index) => dot([RED, PINK, GRAY, BLACK][index]),
  symbols3Circled: (index) => (
    <>
      {dot([GREEN, YELLOW, RED][index])}
      {index === 0 ? tick("#fff", 1.8) : index === 1 ? bang("#fff") : cross("#fff", 1.8)}
    </>
  ),
  symbols3: (index) => (index === 0 ? tick(GREEN, 2.6) : index === 1 ? bang(YELLOW) : cross(RED, 2.6)),
  flags3: (index) => (
    <>
      <path d="M4 2v12.5" stroke={BLACK} strokeWidth="1.3" />
      <path d="M4.7 2.4 13.6 5.6 4.7 8.8z" fill={[GREEN, YELLOW, RED][index]} />
    </>
  ),
  stars3: (index) => (
    <>
      <path d={STAR} fill={index === 0 ? YELLOW : "#fff"} stroke="#c58a12" strokeWidth=".9" />
      {index === 1 && <path d={STAR} fill={YELLOW} clipPath="inset(0 50% 0 0)" />}
    </>
  ),
  ratings4: (index) => bars(4 - index, 4),
  quarters5: (index) => pie(4 - index),
  ratings5: (index) => bars(4 - index, 4),
  boxes5: (index) => boxes(4 - index),
};

export function RuleIcon({ set, index, size = 16 }: { set: IconSetName; index: number; size?: number }) {
  return (
    <svg className="ss-ruleicon" viewBox="0 0 16 16" width={size} height={size} aria-hidden="true">
      {DRAW[set](index)}
    </svg>
  );
}

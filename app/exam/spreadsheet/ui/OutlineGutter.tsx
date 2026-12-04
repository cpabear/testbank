/** The strip beside the headings that shows an outline's levels and folds its groups. */
import type { ReactNode } from "react";

import { depthOf, groupLevels, summaryLine } from "../engine/outline";
import type { Axis } from "../engine/outline";
import type { Group } from "../engine/workbook";

export const LEVEL_STEP = 14;

/** How much room an outline needs beside the headings; none when there is no outline. */
export function gutterSize(groups: Group[]): number {
  const depth = depthOf(groups);
  return depth > 0 ? (depth + 1) * LEVEL_STEP + 3 : 0;
}

interface GutterProps {
  axis: Axis;
  groups: Group[];
  /** The fold button sits past its group rather than before it. */
  after: boolean;
  /** How many rows or columns there are. */
  size: number;
  /** Where a line starts, in pixels along the strip, held to what is in view. */
  at: (line: number) => number;
  onFold: (index: number, folded: boolean) => void;
}

export function OutlineGutter({ axis, groups, after, size, at, onFold }: GutterProps) {
  const levels = groupLevels(groups);
  const place = (along: number, across: number, length: number, breadth: number) => (axis === "row" ? { top: along, left: across, height: length, width: breadth } : { left: along, top: across, width: length, height: breadth });
  const parts: ReactNode[] = [];
  groups.forEach((group, index) => {
    const track = (levels[index] - 1) * LEVEL_STEP + 2;
    const summary = summaryLine(group, after);
    const from = at(group.from);
    const to = at(group.to + 1);
    const room = summary >= 0 && summary < size ? at(summary + 1) - at(summary) : 0;
    const middle = room > 0 ? at(summary) + room / 2 : after ? to : from;
    if (!group.folded && to - from > 2) {
      const [start, end] = after ? [from + 2, Math.max(from + 2, room > 0 ? middle : to)] : [Math.min(to - 2, room > 0 ? middle : from), to - 2];
      parts.push(
        <i key={`${index}line`} className="ss-outline__line" style={place(start, track + 5, end - start, 1)} />,
        <i key={`${index}tick`} className="ss-outline__line" style={place(after ? start : end - 1, track + 5, 1, 5)} />,
      );
    }
    if (room >= 9) {
      parts.push(
        <button key={`${index}fold`} type="button" className="ss-outline__btn" title={group.folded ? "Show detail" : "Hide detail"} style={place(Math.round(middle - 5.5), track, 11, 11)} onClick={() => onFold(index, !group.folded)}>
          {group.folded ? "+" : "−"}
        </button>,
      );
    }
  });
  return <div className={`ss-outline ss-outline--${axis}`}>{parts}</div>;
}

export function OutlineLevels({ axis, groups, onLevel }: { axis: Axis; groups: Group[]; onLevel: (level: number) => void }) {
  const depth = depthOf(groups);
  return (
    <div className={`ss-outline ss-outline__levels ss-outline__levels--${axis}`}>
      {Array.from({ length: depth + 1 }, (_, index) => (
        <button key={index} type="button" className="ss-outline__btn" title={`Level ${index + 1}`} style={axis === "row" ? { left: index * LEVEL_STEP + 2, bottom: 3 } : { top: index * LEVEL_STEP + 2, right: 3 }} onClick={() => onLevel(index + 1)}>
          {index + 1}
        </button>
      ))}
    </div>
  );
}

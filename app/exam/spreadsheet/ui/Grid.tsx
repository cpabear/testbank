import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type { CSSProperties, HTMLAttributes, PointerEvent, ReactNode } from "react";

import { columnName, parseKey, rangeContains, rangeOf } from "../engine/address";
import type { CellRef, Range } from "../engine/address";
import type { Calc } from "../engine/evaluate";
import {
  activeCell,
  activeSheet,
  change,
  extendTo,
  scrollOf,
  scrollTo,
  select,
  selectAlso,
  selectRange,
  selectedRange,
  selectionOf,
} from "../engine/session";
import type { KeyStart, Session } from "../engine/session";
import { filterBlocks, resizeTable } from "../engine/filters";
import type { FilterBlock, FilterOwner } from "../engine/filters";
import {
  clearRange,
  colHidden,
  colWidth,
  rowHidden,
  fillBackTarget,
  fillDownTarget,
  getCell,
  isCovered,
  mergeAt,
  rowHeight,
  setHidden,
  setLineSizes,
} from "../engine/workbook";
import { DEFAULT_FONT_SIZE } from "../engine/workbook";
import type { Border, Sheet } from "../engine/workbook";
import { blend } from "../engine/rules";
import { foldGroup, showLevel } from "../engine/outline";
import { invalidCells, validationAt } from "../engine/validation";
import type { Validation } from "../engine/workbook";
import { OutlineGutter, OutlineLevels, gutterSize } from "./OutlineGutter";
import { dragFill, lastFill, usualFill } from "./commands";
import { CELL_PADDING, shownAt } from "./display";
import { looksOf } from "./looks";
import { lastScroll, lastVisible, pageFrom } from "./paging";
import { RuleIcon } from "./ruleicons";
import { dressingOf } from "./rulelooks";
import { fillCss, hasFill } from "./paint";
import { fontCss, fontOf, lineOf, runCss, textWidth } from "./measure";

export const ROW_HEADER_WIDTH = 40;
/** How soon a second press must follow the first to make a double-click. */
const DOUBLE_CLICK_MS = 500;
export const COL_HEADER_HEIGHT = 20;

export type Update = (change: (session: Session) => Session) => void;

/** The buttons that sit on cells: a filter's, a total cell's list of functions, and the ways to fill again. */
export type SheetButton =
  | { kind: "filter"; owner: FilterOwner; col: number }
  | { kind: "total"; table: number; col: number }
  | { kind: "fill" };

export interface GridHandle {
  focus(): void;
  /** The session scrolled, if need be, to bring a cell into view. */
  reveal(session: Session, cell: CellRef): Session;
  /** Where Page Up or Page Down leads, and the first row then in view; null when the sheet scrolls no further. */
  page(session: Session, start: KeyStart, down: boolean, extend: boolean): { cell: CellRef; top: number } | null;
}

export interface EditorPlace {
  width: number;
  height: number;
  /** How far the editor may grow to the right before it leaves the grid. */
  maxWidth: number;
}

interface GridProps {
  session: Session;
  calc: Calc;
  update: Update;
  /** The cell being edited on the sheet in view, if any. */
  editing: CellRef | null;
  renderEditor: (place: EditorPlace) => ReactNode;
  /** A click picks a cell for the formula being typed instead of selecting it. */
  pointing: boolean;
  /**
   * `extend` (Shift held) stretches the range already pointed at to `focus`;
   * `lines` says that whole rows or columns were picked by their headings.
   */
  onPoint: (anchor: CellRef, focus: CellRef, extend: boolean, lines?: "row" | "col") => void;
  /** Ends any edit in progress; false when it could not be ended. */
  onLeaveEdit: () => boolean;
  onStartEdit: () => void;
  /** A right-click menu is wanted; for a cell's, `cell` is the one it will act on. */
  onMenu: (kind: "cell" | "row" | "col" | "corner", x: number, y: number, cell?: CellRef) => void;
  onAutofit: (axis: "row" | "col", index: number) => void;
  /** A drop-down button on the sheet was pressed; the box is the button's, on screen. */
  onButton: (button: SheetButton, box: DOMRect) => void;
  /** The drop-down button of a cell held to a list was pressed. */
  onPickList: (cell: CellRef, box: DOMRect) => void;
  /** The cell whose comment is being written, and what to do with the text when it is left. */
  noteEditing: CellRef | null;
  onNoteDone: (text: string) => void;
  /** Told when a selection starts and stops being dragged out. */
  onDragging: (dragging: boolean) => void;
  /** The selection was dragged somewhere by its border; with `copy`, a copy of it was. */
  onMoveCells: (source: Range, to: Range, copy: boolean) => void;
  /** Ranges the formula being typed refers to, each in its own color. */
  /** Ranges a formula being typed refers to; `active` is the one being pointed at. */
  highlights: { range: Range; color: string; active?: boolean }[];
  viewportProps: HTMLAttributes<HTMLDivElement>;
  tabs: ReactNode;
}

// ---- Geometry -----------------------------------------------------------

/** Where each row or column starts, in pixels; one extra entry marks the end. */
function offsetsOf(count: number, size: (index: number) => number, zoom: number): number[] {
  const offsets = new Array<number>(count + 1);
  offsets[0] = 0;
  for (let index = 0; index < count; index += 1) {
    offsets[index + 1] = offsets[index] + Math.round(size(index) * zoom);
  }
  return offsets;
}

/** The row or column a pixel falls in. */
function lineAt(offsets: number[], px: number): number {
  let low = 0;
  let high = offsets.length - 2;
  while (low < high) {
    const middle = (low + high + 1) >> 1;
    if (offsets[middle] <= px) low = middle;
    else high = middle - 1;
  }
  return low;
}

interface Geometry {
  rowOff: number[];
  colOff: number[];
  frozenWidth: number;
  frozenHeight: number;
}

/** One axis of the view: lines frozen at the start, then a band that scrolls from `first`. */
interface Band {
  offsets: number[];
  frozen: number;
  first: number;
  room: number;
}

function bandOf(shape: Geometry, sheet: Sheet, first: { row: number; col: number }, view: { width: number; height: number }, axis: "row" | "col"): Band {
  return axis === "row"
    ? { offsets: shape.rowOff, frozen: sheet.frozenRows, first: first.row, room: Math.max(0, view.height - shape.frozenHeight) }
    : { offsets: shape.colOff, frozen: sheet.frozenCols, first: first.col, room: Math.max(0, view.width - shape.frozenWidth) };
}

/** Where the lines stop in the view: at its edge, or at the end of the last line when the rest fits. */
function tailOf(band: Band): number {
  return band.offsets[band.frozen] + Math.max(0, Math.min(band.room, band.offsets[band.offsets.length - 1] - band.offsets[band.first]));
}

/** The sheet pixel under a point of the view. */
function toSheet(band: Band, point: number): number {
  const { offsets, frozen, first } = band;
  if (point < offsets[frozen]) return point;
  return point - offsets[frozen] + offsets[first];
}

/** Where a sheet pixel falls in the view. */
function toView(band: Band, at: number): number {
  const { offsets, frozen, first } = band;
  if (at < offsets[frozen]) return at;
  return Math.min(tailOf(band), Math.max(offsets[frozen], at - offsets[first] + offsets[frozen]));
}

function geometryOf(sheet: Sheet, zoom: number): Geometry {
  const rowOff = offsetsOf(sheet.rows, (row) => rowHeight(sheet, row), zoom);
  const colOff = offsetsOf(sheet.cols, (col) => colWidth(sheet, col), zoom);
  return {
    rowOff,
    colOff,
    frozenWidth: colOff[sheet.frozenCols],
    frozenHeight: rowOff[sheet.frozenRows],
  };
}

const INVALID = new WeakMap<Calc, WeakMap<Sheet, Map<number, Validation>>>();

/** The cells that break their validation rule, worked out once for each state of the sheet. */
function invalidOf(sheet: Sheet, sheetIndex: number, calc: Calc): Map<number, Validation> {
  let bySheet = INVALID.get(calc);
  if (!bySheet) INVALID.set(calc, (bySheet = new WeakMap()));
  let found = bySheet.get(sheet);
  if (!found) {
    found = new Map();
    const read = { value: (row: number, col: number) => calc.value(sheetIndex, row, col), compute: (formula: string, row: number, col: number) => calc.compute(sheetIndex, row, col, formula) };
    for (const cell of invalidCells(sheet, read)) found.set(cell.row * 16384 + cell.col, cell.rule);
    bySheet.set(sheet, found);
  }
  return found;
}

const BORDER_WIDTH: Record<Border["style"], number> = { thin: 1, medium: 2, thick: 3, double: 3, dashed: 1, dotted: 1 };

// ---- One pane -----------------------------------------------------------

interface PaneProps {
  box: { left: number; top: number; width: number; height: number };
  originX: number;
  originY: number;
  rows: [number, number];
  cols: [number, number];
  sheet: Sheet;
  sheetIndex: number;
  calc: Calc;
  geometry: Geometry;
  zoom: number;
  session: Session;
  highlights: GridProps["highlights"];
  fillTo: Preview | null;
  /** Whether the selection can be dragged by its border. */
  movable: boolean;
  editing: CellRef | null;
  renderEditor: GridProps["renderEditor"];
  filters: FilterBlock[];
  /** The cell whose comment the pointer is over, and the one being written. */
  noteShown: CellRef | null;
  /** The cell under the pointer, kept only while a rule goes by it. */
  over: CellRef | null;
  noteEditing: CellRef | null;
  onNoteDone: (text: string) => void;
}

/** A filter's drop-down button: an arrow, or a funnel once its column is filtered. */
function FilterButton({ block, col, style }: { block: FilterBlock; col: number; style: CSSProperties }) {
  const on = block.criteria[col] !== undefined;
  return (
    <span
      className={`ss-filterbtn${on ? " ss-filterbtn--on" : ""}`}
      data-role="filter"
      data-owner={block.owner}
      data-col={col}
      style={style}
    >
      <svg viewBox="0 0 16 16" aria-hidden="true">
        {on ? <path d="M3 4h10l-4 4.5V13l-2-1.2V8.5z" /> : <path d="M4.5 6.5h7L8 10.5z" />}
      </svg>
    </span>
  );
}

function Pane(props: PaneProps) {
  const { sheet, sheetIndex, calc, zoom, session, rows, cols } = props;
  const { rowOff, colOff } = props.geometry;
  const { view } = session;
  if (props.box.width <= 0 || props.box.height <= 0) return null;

  const xOf = (col: number) => colOff[col];
  const yOf = (row: number) => rowOff[row];
  const rect = (range: Range) => ({
    left: xOf(range.left),
    top: yOf(range.top),
    width: xOf(range.right + 1) - xOf(range.left),
    height: yOf(range.bottom + 1) - yOf(range.top),
  });
  const looks = looksOf(sheet, dressingOf(sheet, sheetIndex, calc, session, props.over));
  const filled = (row: number, col: number) => {
    const cell = getCell(sheet, row, col);
    return !!cell && (cell.value !== undefined || cell.formula !== undefined);
  };

  const lines: ReactNode[] = [];
  const fills: ReactNode[] = [];
  const erasers: ReactNode[] = [];
  const texts: ReactNode[] = [];
  const borders: ReactNode[] = [];
  const marks: ReactNode[] = [];

  const right = Math.min(xOf(cols[1] + 1), colOff[sheet.cols]);
  const bottom = Math.min(yOf(rows[1] + 1), rowOff[sheet.rows]);
  if (view.gridlines) {
    for (let row = rows[0]; row <= rows[1] + 1; row += 1) {
      lines.push(
        <i key={`h${row}`} className="ss-line" style={{ left: xOf(cols[0]), top: yOf(row), width: right - xOf(cols[0]) + 1, height: 1 }} />,
      );
    }
  }
  if (view.gridlines) {
    for (let col = cols[0]; col <= cols[1] + 1; col += 1) {
      lines.push(
        <i key={`v${col}`} className="ss-line" style={{ left: xOf(col), top: yOf(rows[0]), width: 1, height: bottom - yOf(rows[0]) + 1 }} />,
      );
    }
  }

  const drawCell = (row: number, col: number, merge: Range | undefined) => {
    const area = merge ?? { top: row, left: col, bottom: row, right: col };
    const box = rect(area);
    const style = looks.style(row, col);
    const key = `${row}:${col}`;
    if (hasFill(style)) {
      fills.push(<i key={key} className="ss-fill" style={{ left: box.left, top: box.top, width: box.width + 1, height: box.height + 1, background: fillCss(style) }} />);
    } else if (merge) {
      // Hides the gridlines inside a merged cell, but not the ones around it.
      fills.push(<i key={key} className="ss-fill" style={{ left: box.left + 1, top: box.top + 1, width: Math.max(0, box.width - 1), height: Math.max(0, box.height - 1), background: "#fff" }} />);
    }
    for (const [side, border] of [["up", style.diagonalUp], ["down", style.diagonalDown]] as const) {
      if (!border) continue;
      const thick = BORDER_WIDTH[border.style];
      borders.push(
        <svg key={`${key}${side}`} className="ss-diagonal" style={{ left: box.left, top: box.top, width: box.width + 1, height: box.height + 1 }}>
          <line
            x1={0}
            y1={side === "up" ? box.height + 1 : 0}
            x2={box.width + 1}
            y2={side === "up" ? 0 : box.height + 1}
            stroke={border.color}
            strokeWidth={border.style === "double" ? 1 : thick}
            strokeDasharray={border.style === "dashed" ? "4 2" : border.style === "dotted" ? "1 2" : undefined}
          />
        </svg>,
      );
    }
    const cell = getCell(sheet, row, col);
    const extra = looks.extra(row, col);
    if (extra?.bar && extra.bar.fraction > 0) {
      const { color, gradient, fraction } = extra.bar;
      fills.push(
        <i
          key={`${key}bar`}
          className="ss-databar"
          style={{
            left: box.left + 2,
            top: box.top + 2,
            width: Math.max(1, (box.width - 3) * fraction),
            height: box.height - 3,
            background: gradient ? `linear-gradient(90deg, ${color}, ${blend(color, "#ffffff", 0.85)})` : color,
            borderColor: gradient ? color : undefined,
          }}
        />,
      );
    }
    if (extra?.icon) {
      const size = Math.max(6, Math.min(Math.round(16 * zoom), box.height - 2));
      marks.push(
        <span key={`${key}icon`} className="ss-cellicon" style={{ left: box.left + 2, top: box.top + (box.height - size) / 2 + 1, width: size, height: size }}>
          <RuleIcon set={extra.icon.set} index={extra.icon.index} size={size} />
        </span>,
      );
    }
    if (cell?.note) marks.push(<i key={key} className="ss-notemark" style={{ left: box.left + box.width - 6, top: box.top + 1 }} />);
    if (props.editing && props.editing.row === row && props.editing.col === col) return;
    const shown = extra?.hideText && !view.showFormulas ? null : shownAt(sheet, sheetIndex, calc, row, col, box.width - 1, zoom, view.showFormulas, style);
    // A caption along the top or bottom edge; in an empty cell it can stand as a prompt.
    if (style.label && style.labelShow !== "hidden" && (shown || style.labelShow !== "visible")) {
      const place = style.labelAt ?? "tl";
      texts.push(
        <div
          key={`${key}label`}
          className="ss-text ss-label"
          style={{
            left: box.left + 1,
            top: box.top + 1,
            width: box.width - 1,
            height: box.height - 1,
            fontSize: 9 * zoom,
            fontWeight: style.labelBold ? 700 : undefined,
            fontStyle: style.labelItalic ? "italic" : undefined,
            color: style.labelColor ?? "#7f7f7f",
            justifyContent: place[1] === "l" ? "flex-start" : place[1] === "r" ? "flex-end" : "center",
            alignItems: place[0] === "t" ? "flex-start" : "flex-end",
          }}
        >
          {style.label}
        </div>,
      );
    }
    if (!shown) return;

    // Text too long for its cell runs on over the empty cells beside it.
    let left = box.left + 1;
    let width = box.width - 1;
    let face = style;
    const indent = (style.indent ?? 0) * 8 * zoom;
    const [padTop, padRight, padBottom, padLeft] = (style.padding ?? [0, 0, 0, 0]).map((each) => each * zoom);
    const turned = !!style.rotation || !!style.stacked;
    if (style.shrink && !style.wrap && !turned) {
      // Shrink to fit: the type gets smaller until the text is no wider than the cell.
      const needed = textWidth(shown.text, fontOf(style, zoom)) + 2 * CELL_PADDING * zoom + indent + padLeft + padRight;
      if (needed > width) face = { ...style, size: Math.max(1, ((style.size ?? DEFAULT_FONT_SIZE) * width) / needed) };
    }
    const font = fontOf(face, zoom);
    if (shown.kind === "text" && !style.wrap && !merge && !turned && !style.shrink && !style.ellipsis) {
      const needed = textWidth(shown.text, font) + 2 * CELL_PADDING * zoom + indent;
      let spare = needed - width;
      const grow = (step: 1 | -1) => {
        for (let at = col + step; spare > 0 && at >= 0 && at < sheet.cols; at += step) {
          if (filled(row, at) || mergeAt(sheet, row, at)) break;
          const gained = xOf(at + 1) - xOf(at);
          if (gained === 0) continue;
          if (!looks.style(row, at).fill && view.gridlines) {
            const lineX = step > 0 ? xOf(at) : xOf(at + 1);
            erasers.push(<i key={`${key}:${at}`} className="ss-eraser" style={{ left: lineX, top: box.top + 1, height: box.height - 1 }} />);
          }
          if (step < 0) left -= gained;
          width += gained;
          spare -= gained;
        }
      };
      if (spare > 0 && shown.align !== "right") grow(1);
      if (spare > 0 && shown.align !== "left") grow(-1);
    }

    const css: CSSProperties = {
      left,
      top: box.top + 1,
      width,
      height: box.height - 1,
      font: fontCss(face, zoom),
      color: style.color ?? shown.color,
      justifyContent: shown.spread ? "space-between" : shown.align === "left" ? "flex-start" : shown.align === "right" ? "flex-end" : "center",
      alignItems: style.valign === "bottom" ? "flex-end" : style.valign === "middle" ? "center" : "flex-start",
      textDecorationLine: [style.underline && "underline", style.strike && "line-through"].filter(Boolean).join(" ") || undefined,
      textDecorationStyle: style.underline === "double" ? "double" : undefined,
      // Text at the top of a cell sits a pixel clear of the gridline above.
      paddingTop: padTop + (style.valign === "bottom" || style.valign === "middle" ? 0 : zoom),
      paddingBottom: padBottom,
      paddingLeft: padLeft + CELL_PADDING * zoom + (shown.align === "left" ? indent : 0),
      paddingRight: padRight + CELL_PADDING * zoom + (shown.align === "right" ? indent : 0),
    };
    // Text written in runs keeps each run's own look.
    const runs = cell?.runs && cell.runs.map((run) => run.text).join("") === shown.text ? cell.runs : null;
    const written: ReactNode = runs ? runs.map((run, index) => <span key={index} style={runCss(run, zoom)}>{run.text}</span>) : shown.text;
    // Turned text is laid out in the box its turned shape needs.
    let turnedText: ReactNode = null;
    if (style.stacked) turnedText = <span className="ss-text__stack">{shown.text}</span>;
    else if (style.rotation) {
      const angle = (style.rotation * Math.PI) / 180;
      const wide = textWidth(shown.text, font);
      const tall = lineOf(face, zoom);
      const boxWide = Math.abs(wide * Math.cos(angle)) + Math.abs(tall * Math.sin(angle));
      const boxTall = Math.abs(wide * Math.sin(angle)) + Math.abs(tall * Math.cos(angle));
      turnedText = (
        <span className="ss-text__turn" style={{ width: boxWide, height: boxTall }}>
          <span style={{ transform: `translate(-50%, -50%) rotate(${-style.rotation}deg)` }}>{shown.text}</span>
        </span>
      );
    }
    texts.push(
      <div key={key} className={`ss-text${style.wrap ? " ss-text--wrap" : ""}${style.ellipsis && !style.wrap ? " ss-text--dots" : ""}`} style={css}>
        {turnedText ? (
          turnedText
        ) : style.ellipsis && !style.wrap ? (
          <span>{shown.text}</span>
        ) : shown.spread ? (
          <>
            <span>{shown.spread[0]}</span>
            <span>{shown.spread[1]}</span>
          </>
        ) : style.wrap ? (
          <span style={{ textAlign: shown.align, width: "100%" }}>{written}</span>
        ) : runs ? (
          <span>{written}</span>
        ) : (
          shown.text
        )}
      </div>,
    );
  };

  const edge = (key: string, border: Border | undefined, x: number, y: number, length: number, upright: boolean) => {
    if (!border || length <= 0) return;
    const thick = BORDER_WIDTH[border.style];
    const back = thick > 1 ? 1 : 0;
    const style: CSSProperties = upright
      ? { left: x - back, top: y, width: thick, height: length + 1 }
      : { left: x, top: y - back, width: length + 1, height: thick };
    if (border.style === "double") {
      Object.assign(style, {
        background: "none",
        [upright ? "borderLeft" : "borderTop"]: `1px solid ${border.color}`,
        [upright ? "borderRight" : "borderBottom"]: `1px solid ${border.color}`,
      });
    } else if (border.style === "dashed" || border.style === "dotted") {
      Object.assign(style, { background: "none", [upright ? "borderLeft" : "borderTop"]: `1px ${border.style} ${border.color}` });
    } else style.background = border.color;
    borders.push(<i key={key} className="ss-border" style={style} />);
  };

  const drawnMerges = new Set<Range>();
  // Scan whole rows: text from a cell out of view may run into view.
  for (let row = rows[0]; row <= rows[1]; row += 1) {
    if (yOf(row + 1) === yOf(row)) continue;
    for (let col = 0; col < sheet.cols; col += 1) {
      const merge = mergeAt(sheet, row, col);
      if (merge) {
        if (!drawnMerges.has(merge) && merge.right >= cols[0] && merge.left <= cols[1]) {
          drawnMerges.add(merge);
          drawCell(merge.top, merge.left, merge);
        }
      } else if (getCell(sheet, row, col) || looks.dressed(row, col)) drawCell(row, col, undefined);
      if (col < cols[0] || col > cols[1] || xOf(col + 1) === xOf(col)) continue;
      const wide = xOf(col + 1) - xOf(col);
      const tall = yOf(row + 1) - yOf(row);
      if (!merge || merge.top === row) edge(`t${row}:${col}`, looks.border(row, col, "top"), xOf(col), yOf(row), wide, false);
      if (!merge || merge.left === col) edge(`l${row}:${col}`, looks.border(row, col, "left"), xOf(col), yOf(row), tall, true);
      if (row === rows[1] || row === sheet.rows - 1) edge(`b${row}:${col}`, looks.border(row, col, "bottom"), xOf(col), yOf(row + 1), wide, false);
      if (col === cols[1] || col === sheet.cols - 1) edge(`r${row}:${col}`, looks.border(row, col, "right"), xOf(col + 1), yOf(row), tall, true);
    }
  }

  // The drop-down buttons of the filters whose button row is a row of cells.
  const buttons: ReactNode[] = [];
  for (const block of props.filters) {
    if (block.buttons < rows[0] || block.buttons > rows[1] || yOf(block.buttons + 1) === yOf(block.buttons)) continue;
    for (let col = Math.max(block.rows.left, cols[0]); col <= Math.min(block.rows.right, cols[1]); col += 1) {
      const wide = xOf(col + 1) - xOf(col);
      if (wide < 6) continue;
      const size = Math.min(Math.round(17 * zoom), yOf(block.buttons + 1) - yOf(block.buttons) - 2, wide - 2);
      buttons.push(
        <FilterButton
          key={`${block.owner}:${col}`}
          block={block}
          col={col}
          style={{ left: xOf(col + 1) - size - 1, top: yOf(block.buttons + 1) - size - 1, width: size, height: size }}
        />,
      );
    }
  }

  // The selection: a tint over all of it but the active cell, and a frame.
  const selected = selectedRange(session);
  const active = activeCell(session);
  for (const table of sheet.tables) {
    const { bottom: last, right: end } = table.range;
    if (table.resizeHandle && last >= rows[0] && last <= rows[1] && end >= cols[0] && end <= cols[1] && yOf(last + 1) > yOf(last)) {
      buttons.push(<i key={`grip${table.id}`} className="ss-tablegrip" data-role="tablegrip" data-owner={table.id} style={{ left: xOf(end + 1) - 6, top: yOf(last + 1) - 6 }} />);
    }
    const onTotal = table.total && table.totalList && active.row === last && active.col >= table.range.left && active.col <= end;
    if (onTotal && !props.editing && last >= rows[0] && last <= rows[1] && active.col >= cols[0] && active.col <= cols[1]) {
      const size = Math.min(Math.round(17 * zoom), yOf(last + 1) - yOf(last) - 2);
      buttons.push(
        <span key={`total${table.id}`} className="ss-filterbtn" data-role="total" data-owner={table.id} data-col={active.col} style={{ left: xOf(active.col + 1) + 1, top: yOf(last + 1) - size - 1, width: size, height: size }}>
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M4.5 6.5h7L8 10.5z" />
          </svg>
        </span>,
      );
    }
  }
  const again = props.editing ? null : lastFill(session)?.target;
  if (again && again.bottom >= rows[0] && again.bottom <= rows[1] && again.right >= cols[0] && again.right <= cols[1]) {
    buttons.push(
      <span key="fillagain" className="ss-filterbtn" data-role="fillagain" title="Fill options" style={{ left: xOf(again.right + 1) + 4, top: yOf(again.bottom + 1) + 4, width: 18, height: 18 }}>
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path fillRule="evenodd" d="M2 2h7v7H2zM3.3 3.3v4.4h4.4V3.3zM10.8 8.6h1.4v2.2h2.2v1.4h-2.2v2.2h-1.4v-2.2H8.6v-1.4h2.2z" />
        </svg>
      </span>,
    );
  }
  const activeArea = mergeAt(sheet, active.row, active.col) ?? { top: active.row, left: active.col, bottom: active.row, right: active.col };
  const tints: Range[] = [
    { ...selected, bottom: activeArea.top - 1 },
    { ...selected, top: activeArea.bottom + 1 },
    { top: activeArea.top, bottom: activeArea.bottom, left: selected.left, right: activeArea.left - 1 },
    { top: activeArea.top, bottom: activeArea.bottom, left: activeArea.right + 1, right: selected.right },
  ].filter((range) => range.top <= range.bottom && range.left <= range.right);
  const extra = selectionOf(session).more ?? [];
  // Comments: the pinned ones, the one under the pointer, and the one being written.
  const notes: ReactNode[] = [];
  const inPane = (at: CellRef) => at.row >= rows[0] && at.row <= rows[1] && at.col >= cols[0] && at.col <= cols[1];
  // Validation: a list's drop button and the input message at the active cell, and rings round what is wrong.
  const rule = sheet.validations.length > 0 ? validationAt(sheet, active.row, active.col) : undefined;
  if (rule && !props.editing && inPane(active)) {
    const box = rect(activeArea);
    if (rule.kind === "list" && rule.dropdown) {
      const size = Math.min(Math.round(17 * zoom), box.height);
      buttons.push(
        <span key="pick" className="ss-filterbtn" data-role="picklist" data-row={active.row} data-col={active.col} style={{ left: box.left + box.width + 1, top: box.top + box.height - size, width: size, height: size }}>
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M4.5 6.5h7L8 10.5z" />
          </svg>
        </span>,
      );
    }
    if (rule.showInput && (rule.inputTitle !== "" || rule.inputMessage !== "")) {
      notes.push(
        <div key="hint" className="ss-prompt" style={{ left: box.left + Math.round(box.width / 2), top: box.top + box.height + 5 }}>
          {rule.inputTitle !== "" && <b>{rule.inputTitle}</b>}
          {rule.inputMessage}
        </div>,
      );
    }
  }
  if (sheet.circled && sheet.validations.length > 0) {
    for (const [key, broken] of invalidOf(sheet, sheetIndex, calc)) {
      const at = { row: Math.floor(key / 16384), col: key % 16384 };
      if (!inPane(at) || rowHidden(sheet, at.row) || colHidden(sheet, at.col) || isCovered(sheet, at.row, at.col)) continue;
      const box = rect(mergeAt(sheet, at.row, at.col) ?? rangeOf(at));
      const color = broken.highlightColor || "#ff0000";
      if (broken.highlight === "dogear") {
        notes.push(<i key={`bad${key}`} className="ss-dogear" style={{ left: box.left + 1, top: box.top + 1, borderTopColor: color }} />);
      } else if (broken.highlight === "icon") {
        notes.push(
          <svg key={`bad${key}`} className="ss-circle" viewBox="0 0 14 14" style={{ left: box.left + box.width + 2, top: box.top + Math.max(0, (box.height - 14) / 2), width: 14, height: 14 }}>
            <circle cx="7" cy="7" r="6.5" fill={color} />
            <path d="M7 3.2v5M7 10v1.2" stroke="#fff" strokeWidth="1.8" />
          </svg>,
        );
      } else {
        notes.push(
          <svg key={`bad${key}`} className="ss-circle" style={{ left: box.left - 5, top: box.top - 3, width: box.width + 10, height: box.height + 6 }}>
            <ellipse cx="50%" cy="50%" rx={(box.width + 8) / 2} ry={(box.height + 4) / 2} fill="none" stroke={color} strokeWidth="1.5" />
          </svg>,
        );
      }
    }
  }
  const noteBox = (at: CellRef, writing: boolean) => {
    const note = getCell(sheet, at.row, at.col)?.note;
    if (!note && !writing) return;
    if (at.row < rows[0] || at.row > rows[1] || at.col < cols[0] || at.col > cols[1]) return;
    const box = rect(mergeAt(sheet, at.row, at.col) ?? rangeOf(at));
    const left = box.left + box.width + 12;
    const top = Math.max(2, box.top - 8);
    notes.push(
      <svg key={`${at.row}:${at.col}arrow`} className="ss-notearrow" style={{ left: box.left + box.width - 2, top, width: 16, height: Math.max(12, box.top - top + 6) }}>
        <path d={`M2 ${box.top - top + 3} L14 3 M2 ${box.top - top + 3} l5 -1 M2 ${box.top - top + 3} l2 -4.5`} />
      </svg>,
      writing ? (
        <textarea
          key={`${at.row}:${at.col}`}
          className="ss-note ss-note--edit"
          aria-label="Comment"
          autoFocus
          defaultValue={note?.text ?? ""}
          style={{ left, top, background: note?.fill, color: note?.color }}
          onBlur={(event) => props.onNoteDone(event.currentTarget.value)}
          onKeyDown={(event) => {
            event.stopPropagation();
            if (event.key === "Escape") event.currentTarget.blur();
          }}
        />
      ) : (
        <div key={`${at.row}:${at.col}`} className="ss-note" style={{ left, top, background: note?.fill, color: note?.color }}>
          {note?.text}
        </div>
      ),
    );
  };
  const writing = props.noteEditing;
  for (const [key, cell] of Object.entries(sheet.cells)) {
    if (!cell.note?.pinned) continue;
    const at = parseKey(key);
    if (isCovered(sheet, at.row, at.col)) continue;
    if (!(writing && writing.row === at.row && writing.col === at.col)) noteBox(at, false);
  }
  const hovered = props.noteShown;
  if (hovered && !getCell(sheet, hovered.row, hovered.col)?.note?.pinned && !(writing && writing.row === hovered.row && writing.col === hovered.col)) noteBox(hovered, false);
  if (writing) noteBox(writing, true);
  const frame = rect(selected);
  const clip = session.clip && session.clip.sheetId === sheet.id ? rect(session.clip.range) : null;
  const preview = props.fillTo ? rect(props.fillTo.range) : null;
  const editBox = props.editing ? rect(mergeAt(sheet, props.editing.row, props.editing.col) ?? rangeOf(props.editing)) : null;
  const editingHere =
    props.editing !== null &&
    (props.editing.row >= rows[0] || props.editing.row < sheet.frozenRows) &&
    props.editing.row <= rows[1] &&
    props.editing.col >= cols[0] &&
    props.editing.col <= cols[1];

  return (
    <div className="ss-pane" style={props.box}>
      <div className="ss-pane__sheet" style={{ left: -props.originX, top: -props.originY }}>
        {lines}
        {fills}
        {erasers}
        {texts}
        {borders}
        {marks}
        {buttons}
        {extra.map((range, index) => {
          const box = rect(range);
          return <i key={`x${index}`} className="ss-tint ss-tint--more" style={{ left: box.left, top: box.top, width: box.width + 1, height: box.height + 1 }} />;
        })}
        {tints.map((range, index) => {
          const box = rect(range);
          return <i key={index} className="ss-tint" style={{ left: box.left, top: box.top, width: box.width + 1, height: box.height + 1 }} />;
        })}
        {props.highlights.map((highlight, index) => {
          const box = rect(highlight.range);
          return (
            <i
              key={index}
              className={`ss-highlight${highlight.active ? " ss-highlight--active" : ""}`}
              style={{
                left: box.left,
                top: box.top,
                width: box.width + 1,
                height: box.height + 1,
                color: highlight.color,
                background: highlight.active ? `${highlight.color}1a` : undefined,
              }}
            >
              <b />
              <b />
              <b />
              <b />
            </i>
          );
        })}
        {clip && <i className="ss-clip" style={{ left: clip.left - 1, top: clip.top - 1, width: clip.width + 3, height: clip.height + 3 }} />}
        {!props.editing && (
          <>
            <i className="ss-frame" style={{ left: frame.left - 1, top: frame.top - 1, width: frame.width + 3, height: frame.height + 3 }} />
            {props.movable && (
              <>
                <i className="ss-edge" data-role="move" style={{ left: frame.left - EDGE, top: frame.top - EDGE, width: frame.width + 2 * EDGE + 1, height: 2 * EDGE + 1 }} />
                <i className="ss-edge" data-role="move" style={{ left: frame.left - EDGE, top: frame.top + frame.height - EDGE, width: frame.width + 2 * EDGE + 1, height: 2 * EDGE + 1 }} />
                <i className="ss-edge" data-role="move" style={{ left: frame.left - EDGE, top: frame.top - EDGE, width: 2 * EDGE + 1, height: frame.height + 2 * EDGE + 1 }} />
                <i className="ss-edge" data-role="move" style={{ left: frame.left + frame.width - EDGE, top: frame.top - EDGE, width: 2 * EDGE + 1, height: frame.height + 2 * EDGE + 1 }} />
              </>
            )}
            <i className="ss-handle" data-role="fill" style={{ left: frame.left + frame.width - 3, top: frame.top + frame.height - 3 }} />
          </>
        )}
        {notes}
        {preview && <i className={`ss-preview${props.fillTo?.left ? " ss-preview--clears" : ""}`} style={{ left: preview.left - 1, top: preview.top - 1, width: preview.width + 3, height: preview.height + 3 }} />}
        {editBox && editingHere && (
          <div className="ss-editor" style={{ left: editBox.left - 1, top: editBox.top - 1 }}>
            {props.renderEditor({
              width: editBox.width + 3,
              height: editBox.height + 3,
              maxWidth: Math.max(editBox.width + 3, props.originX + props.box.width - editBox.left),
            })}
          </div>
        )}
      </div>
    </div>
  );
}

/** How far either side of the selection's border the pointer can take hold of it, and how far it may slip before that is a drag. */
const EDGE = 3;
const SLIP = 4;

// ---- The grid -----------------------------------------------------------

/** What a drag would fill if it ended now, or where it would put its cells; or would clear, when it says what stays selected (`left`). */
interface Preview {
  range: Range;
  left?: Range;
  /** Set when the drag moves cells rather than filling them. */
  moves?: boolean;
}

type Drag =
  | { kind: "select"; anchor: CellRef; also: boolean }
  | { kind: "point"; anchor: CellRef; extend: boolean }
  | { kind: "fill"; source: Range }
  /** `grabbed` is the cell of the range that the pointer holds; `x` and `y` are where it was pressed. */
  | { kind: "move"; source: Range; grabbed: CellRef; x: number; y: number; moved: boolean }
  | { kind: "table"; id: number; from: Range }
  | { kind: "lines"; axis: "row" | "col"; anchor: number }
  | { kind: "pointlines"; axis: "row" | "col"; anchor: number; extend: boolean }
  | { kind: "resize"; axis: "row" | "col"; index: number; start: number; size: number };

export const Grid = forwardRef<GridHandle, GridProps>(function Grid(props, ref) {
  const { session, calc, update } = props;
  const sheet = activeSheet(session);
  const zoom = session.view.zoom;
  const scroll = scrollOf(session);
  const geometry = useMemo(() => geometryOf(sheet, zoom), [sheet, zoom]);
  const filters = useMemo(() => filterBlocks(sheet), [sheet]);
  const { rowOff, colOff, frozenWidth, frozenHeight } = geometry;

  const viewport = useRef<HTMLDivElement>(null);
  const vertical = useRef<HTMLDivElement>(null);
  const horizontal = useRef<HTMLDivElement>(null);
  const drag = useRef<Drag | null>(null);
  /** The heading edge pressed last, and when: a second press soon after on the same edge is a double-click. */
  const lastGrip = useRef<{ axis: "row" | "col"; index: number; time: number } | null>(null);
  /** Whether a heading is being pressed with the left button. */
  const headPressed = useRef(false);
  const [size, setSize] = useState({ width: 600, height: 400 });
  const [fillTo, setFillTo] = useState<Preview | null>(null);
  /** Whether the left button last went down on the fill handle. */
  const onHandle = useRef(false);
  /** Whether it last went down on the selection's border. */
  const onEdge = useRef(false);
  const [guide, setGuide] = useState<{ axis: "row" | "col"; at: number } | null>(null);
  const [hover, setHover] = useState<CellRef | null>(null);
  const hasNotes = useMemo(() => Object.values(sheet.cells).some((cell) => cell.note), [sheet]);
  const [over, setOver] = useState<CellRef | null>(null);
  const watched = sheet.rules.some((rule) => rule.kind === "state" && rule.state === "hover");

  useLayoutEffect(() => {
    const element = viewport.current!;
    const measure = () => setSize({ width: element.clientWidth, height: element.clientHeight });
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const rowBand = bandOf(geometry, sheet, scroll, size, "row");
  const colBand = bandOf(geometry, sheet, scroll, size, "col");
  const roomX = colBand.room;
  const roomY = rowBand.room;
  const lastRow = lastVisible(rowOff, scroll.row, roomY);
  const lastCol = lastVisible(colOff, scroll.col, roomX);
  const maxRow = lastScroll(rowOff, sheet.frozenRows, roomY);
  const maxCol = lastScroll(colOff, sheet.frozenCols, roomX);

  // The latest values, for handlers that outlive a render.
  const live = useRef({ session, geometry, size, maxRow, maxCol });
  live.current = { session, geometry, size, maxRow, maxCol };

  const reveal = useCallback((from: Session, cell: CellRef): Session => {
    const target = activeSheet(from);
    const shape = geometryOf(target, from.view.zoom);
    const at = scrollOf(from);
    const fit = (offsets: number[], frozen: number, first: number, index: number, room: number) => {
      if (index < frozen) return first;
      if (index < first) return index;
      let next = first;
      while (next < index && offsets[index + 1] - offsets[next] > room) next += 1;
      return next;
    };
    const merge = mergeAt(target, cell.row, cell.col);
    const view = live.current.size;
    const row = fit(shape.rowOff, target.frozenRows, at.row, merge?.bottom ?? cell.row, view.height - shape.frozenHeight);
    const col = fit(shape.colOff, target.frozenCols, at.col, merge?.right ?? cell.col, view.width - shape.frozenWidth);
    return scrollTo(from, Math.min(row, merge?.top ?? cell.row) < target.frozenRows ? row : Math.min(row, Math.max(merge?.top ?? cell.row, target.frozenRows)), Math.min(col, Math.max(merge?.left ?? cell.col, target.frozenCols)));
  }, []);

  useImperativeHandle(
    ref,
    () => ({
      focus: () => viewport.current?.focus({ preventScroll: true }),
      reveal,
      page: (from, start, down, extend) => {
        const target = activeSheet(from);
        const shape = geometryOf(target, from.view.zoom);
        return pageFrom(target, shape.rowOff, live.current.size.height - shape.frozenHeight, scrollOf(from).row, start, down, extend);
      },
    }),
    [reveal],
  );

  // Scroll bars: native ones, standing in for the grid's own scrolling.
  const scrollY = rowOff[scroll.row] - rowOff[sheet.frozenRows];
  const scrollX = colOff[scroll.col] - colOff[sheet.frozenCols];
  const maxScrollY = rowOff[maxRow] - rowOff[sheet.frozenRows];
  const maxScrollX = colOff[maxCol] - colOff[sheet.frozenCols];
  useLayoutEffect(() => {
    const bar = vertical.current;
    if (bar && lineAt(rowOff, rowOff[sheet.frozenRows] + bar.scrollTop) !== scroll.row) bar.scrollTop = scrollY;
    const across = horizontal.current;
    if (across && lineAt(colOff, colOff[sheet.frozenCols] + across.scrollLeft) !== scroll.col) across.scrollLeft = scrollX;
  });

  const onBarScroll = () => {
    const { session: now, geometry: shape, maxRow: rowLimit, maxCol: colLimit } = live.current;
    const target = activeSheet(now);
    const bar = vertical.current!;
    const across = horizontal.current!;
    const row = Math.min(lineAt(shape.rowOff, shape.rowOff[target.frozenRows] + bar.scrollTop), rowLimit);
    const col = Math.min(lineAt(shape.colOff, shape.colOff[target.frozenCols] + across.scrollLeft), colLimit);
    update((s) => scrollTo(s, row, col));
  };

  useEffect(() => {
    const element = viewport.current!;
    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey) return;
      event.preventDefault();
      const { maxRow: rowLimit, maxCol: colLimit } = live.current;
      const sideways = event.shiftKey ? event.deltaY : event.deltaX;
      const down = event.shiftKey ? 0 : event.deltaY;
      update((s) => {
        const at = scrollOf(s);
        const row = Math.min(Math.max(at.row + Math.sign(down) * 3, 0), Math.max(rowLimit, at.row));
        const col = Math.min(Math.max(at.col + Math.sign(sideways), 0), Math.max(colLimit, at.col));
        return scrollTo(s, row, col);
      });
    };
    element.addEventListener("wheel", onWheel, { passive: false });
    return () => element.removeEventListener("wheel", onWheel);
  }, [update]);

  // ---- Pointer ----------------------------------------------------------

  /** The cell under a point of the screen, held to the edges of the sheet. */
  const cellAt = (clientX: number, clientY: number): CellRef => {
    const { session: now, geometry: shape, size: view } = live.current;
    const at = scrollOf(now);
    const target = activeSheet(now);
    const box = viewport.current!.getBoundingClientRect();
    const sheetX = toSheet(bandOf(shape, target, at, view, "col"), clientX - box.left);
    const sheetY = toSheet(bandOf(shape, target, at, view, "row"), clientY - box.top);
    return { row: lineAt(shape.rowOff, Math.max(0, sheetY)), col: lineAt(shape.colOff, Math.max(0, sheetX)) };
  };

  /** Scrolls a step when a drag is held past the edge of the grid. */
  const lastNudge = useRef(0);
  const nudge = (clientX: number, clientY: number) => {
    const now = Date.now();
    if (now - lastNudge.current < 60) return;
    const box = viewport.current!.getBoundingClientRect();
    const rows = clientY > box.bottom ? 1 : clientY < box.top + live.current.geometry.frozenHeight ? -1 : 0;
    const cols = clientX > box.right ? 1 : clientX < box.left + live.current.geometry.frozenWidth ? -1 : 0;
    if (rows === 0 && cols === 0) return;
    lastNudge.current = now;
    update((s) => {
      const at = scrollOf(s);
      return scrollTo(s, Math.min(at.row + rows, Math.max(live.current.maxRow, at.row)), Math.min(at.col + cols, Math.max(live.current.maxCol, at.col)));
    });
  };

  const fillTarget = (source: Range, to: CellRef): Preview | null => {
    const down = to.row > source.bottom ? to.row - source.bottom : source.top > to.row ? to.row - source.top : 0;
    const across = to.col > source.right ? to.col - source.right : source.left > to.col ? to.col - source.left : 0;
    if (down === 0 && across === 0) {
      const back = fillBackTarget(source, to);
      return back && { range: back.cleared, left: back.left };
    }
    if (Math.abs(down) >= Math.abs(across)) {
      return { range: down > 0 ? { ...source, bottom: to.row } : { ...source, top: to.row } };
    }
    return { range: across > 0 ? { ...source, right: to.col } : { ...source, left: to.col } };
  };

  /** Where dragging the held range to a cell would put it, kept on the sheet; or null where it would stay. */
  const moveTarget = (source: Range, grabbed: CellRef, to: CellRef): Preview | null => {
    const down = Math.max(-source.top, Math.min(sheet.rows - 1 - source.bottom, to.row - grabbed.row));
    const across = Math.max(-source.left, Math.min(sheet.cols - 1 - source.right, to.col - grabbed.col));
    if (down === 0 && across === 0) return null;
    return { range: { top: source.top + down, bottom: source.bottom + down, left: source.left + across, right: source.right + across }, moves: true };
  };

  /** Opens a filter's panel when what was pressed is one of its buttons. */
  const pressFilter = (target: HTMLElement): boolean => {
    const button = target.closest<HTMLElement>('[data-role="filter"], [data-role="total"], [data-role="fillagain"]');
    if (!button) return false;
    if (!props.onLeaveEdit()) return true;
    if (button.dataset.role === "fillagain") {
      props.onButton({ kind: "fill" }, button.getBoundingClientRect());
      return true;
    }
    const col = Number(button.dataset.col);
    const owner = button.dataset.owner === "sheet" ? "sheet" : Number(button.dataset.owner);
    if (button.dataset.role === "total") props.onButton({ kind: "total", table: Number(button.dataset.owner), col }, button.getBoundingClientRect());
    else props.onButton({ kind: "filter", owner, col }, button.getBoundingClientRect());
    return true;
  };

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return;
    const target = event.target as HTMLElement;
    onHandle.current = target.dataset.role === "fill" && !props.pointing;
    onEdge.current = target.dataset.role === "move" && !props.pointing;
    if (target.closest(".ss-editor, .ss-note--edit")) return;
    const picklist = props.pointing ? null : target.closest<HTMLElement>('[data-role="picklist"]');
    if (picklist) {
      if (!props.onLeaveEdit()) return;
      const at = { row: Number(picklist.dataset.row), col: Number(picklist.dataset.col) };
      update((s) => select(s, at));
      viewport.current!.focus({ preventScroll: true });
      props.onPickList(at, picklist.getBoundingClientRect());
      return;
    }
    if (pressFilter(target)) return;
    const cell = cellAt(event.clientX, event.clientY);
    const gripped = target.dataset.role === "tablegrip" ? sheet.tables.find((each) => each.id === Number(target.dataset.owner)) : undefined;
    if (gripped && !props.pointing) {
      if (!props.onLeaveEdit()) return;
      drag.current = { kind: "table", id: gripped.id, from: gripped.range };
    } else if (onHandle.current) {
      if (!props.onLeaveEdit()) return;
      drag.current = { kind: "fill", source: selectedRange(session) };
    } else if (onEdge.current) {
      if (!props.onLeaveEdit()) return;
      const source = selectedRange(session);
      // The border can be held from just outside the range as well.
      const grabbed = {
        row: Math.max(source.top, Math.min(source.bottom, cell.row)),
        col: Math.max(source.left, Math.min(source.right, cell.col)),
      };
      drag.current = { kind: "move", source, grabbed, x: event.clientX, y: event.clientY, moved: false };
      viewport.current!.focus({ preventScroll: true });
    } else if (props.pointing) {
      drag.current = { kind: "point", anchor: cell, extend: event.shiftKey };
      props.onPoint(cell, cell, event.shiftKey);
    } else {
      if (!props.onLeaveEdit()) return;
      const anchor = event.shiftKey ? selectionOf(session).anchor : cell;
      const also = (event.ctrlKey || event.metaKey) && !event.shiftKey;
      update((s) => (also ? selectAlso(s, cell) : select(s, anchor, cell)));
      drag.current = { kind: "select", anchor, also };
      props.onDragging(true);
      viewport.current!.focus({ preventScroll: true });
    }
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const held = drag.current;
    if (watched) {
      const at = cellAt(event.clientX, event.clientY);
      if (at.row !== over?.row || at.col !== over?.col) setOver(at);
    }
    if (!held && hasNotes) {
      const over = cellAt(event.clientX, event.clientY);
      const merged = mergeAt(sheet, over.row, over.col);
      const at = merged ? { row: merged.top, col: merged.left } : over;
      const next = getCell(sheet, at.row, at.col)?.note ? at : null;
      if ((next?.row ?? -1) !== (hover?.row ?? -1) || (next?.col ?? -1) !== (hover?.col ?? -1)) setHover(next);
    }
    if (!held || held.kind === "lines" || held.kind === "pointlines" || held.kind === "resize") return;
    // A press on the border that slips a little is not a drag.
    if (held.kind === "move" && !held.moved) {
      if (Math.hypot(event.clientX - held.x, event.clientY - held.y) <= SLIP) return;
      held.moved = true;
    }
    nudge(event.clientX, event.clientY);
    const cell = cellAt(event.clientX, event.clientY);
    if (held.kind === "select") {
      update((s) => {
        const { focus } = selectionOf(s);
        // A drag that stays inside a merged cell picks just that cell.
        const merged = mergeAt(activeSheet(s), held.anchor.row, held.anchor.col);
        const to = merged && rangeContains(merged, cell.row, cell.col) ? held.anchor : cell;
        if (focus.row === to.row && focus.col === to.col) return s;
        return held.also ? extendTo(s, held.anchor, to) : select(s, held.anchor, to);
      });
    } else if (held.kind === "point") props.onPoint(held.anchor, cell, held.extend);
    else if (held.kind === "table") {
      const least = held.from.top + (sheet.tables.find((each) => each.id === held.id)?.header ? 1 : 0);
      setFillTo({ range: { ...held.from, bottom: Math.max(cell.row, least), right: Math.max(cell.col, held.from.left) } });
    } else if (held.kind === "move") setFillTo(moveTarget(held.source, held.grabbed, cell));
    else setFillTo(fillTarget(held.source, cell));
  };

  const onPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    const held = drag.current;
    drag.current = null;
    if (held?.kind === "select") props.onDragging(false);
    if (held?.kind === "table") {
      const wanted = fillTo?.range;
      setFillTo(null);
      if (wanted) update((s) => change(s, (current) => resizeTable(current, held.id, wanted) ?? current));
      return;
    }
    if (held?.kind !== "fill" && held?.kind !== "move") return;
    const wanted = fillTo;
    setFillTo(null);
    if (!wanted) return;
    if (held.kind === "move") return props.onMoveCells(held.source, wanted.range, event.ctrlKey || event.metaKey);
    const { range, left } = wanted;
    if (left) update((s) => selectRange(change(s, (current) => clearRange(current, range, "content")), left));
    else update(dragFill(held.source, range, usualFill(held.source, event.ctrlKey || event.metaKey)));
  };

  /** A double-click on the fill handle fills down beside the data. */
  const fillDown = () =>
    update((s) => {
      const source = selectedRange(s);
      const target = fillDownTarget(activeSheet(s), source);
      return target ? dragFill(source, target, usualFill(source))(s) : s;
    });

  // ---- Headers ----------------------------------------------------------

  const selected = selectedRange(session);
  const lineEnds = (axis: "row" | "col", from: number, to: number): [CellRef, CellRef] =>
    axis === "col"
      ? [{ row: 0, col: from }, { row: sheet.rows - 1, col: to }]
      : [{ row: from, col: 0 }, { row: to, col: sheet.cols - 1 }];
  /** Selects whole rows or columns of `s`, which holds any entry the click has just ended; `session` does not yet. */
  const wholeLines = (axis: "row" | "col", from: number, to: number) => (s: Session) => select(s, ...lineEnds(axis, from, to));

  const headerIndex = (axis: "row" | "col", event: { clientX: number; clientY: number }) =>
    axis === "col" ? cellAt(event.clientX, viewport.current!.getBoundingClientRect().top).col : cellAt(viewport.current!.getBoundingClientRect().left, event.clientY).row;

  /** Keeps the caret in the formula while its cells are being picked. */
  const keepCaret = (event: React.MouseEvent) => {
    if (props.pointing) event.preventDefault();
  };

  const onHeaderDown = (axis: "row" | "col") => (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return;
    if (pressFilter(event.target as HTMLElement)) return;
    const grip = (event.target as HTMLElement).dataset.resize;
    if (props.pointing && grip === undefined) {
      // In the middle of a formula, a heading puts in its whole row or column.
      const index = headerIndex(axis, event);
      event.currentTarget.setPointerCapture(event.pointerId);
      drag.current = { kind: "pointlines", axis, anchor: index, extend: event.shiftKey };
      props.onPoint(...lineEnds(axis, index, index), event.shiftKey, axis);
      return;
    }
    if (!props.onLeaveEdit()) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    headPressed.current = true;
    if (grip !== undefined) {
      const index = Number(grip);
      // The strip holds the pointer, so the edge itself never hears a
      // double-click: two presses on it in quick succession fit the line.
      const before = lastGrip.current;
      if (before && before.axis === axis && before.index === index && event.timeStamp - before.time < DOUBLE_CLICK_MS) {
        lastGrip.current = null;
        drag.current = null;
        props.onAutofit(axis, index);
        return;
      }
      lastGrip.current = { axis, index, time: event.timeStamp };
      const sizeNow = axis === "col" ? colOff[index + 1] - colOff[index] : rowOff[index + 1] - rowOff[index];
      drag.current = { kind: "resize", axis, index, start: axis === "col" ? event.clientX : event.clientY, size: sizeNow };
      return;
    }
    const index = headerIndex(axis, event);
    const { anchor } = selectionOf(session);
    const from = event.shiftKey ? (axis === "col" ? anchor.col : anchor.row) : index;
    drag.current = { kind: "lines", axis, anchor: from };
    update(wholeLines(axis, from, index));
    viewport.current!.focus({ preventScroll: true });
  };

  const onHeaderMove = (axis: "row" | "col") => (event: PointerEvent<HTMLDivElement>) => {
    const held = drag.current;
    if (!held) return;
    if (held.kind === "resize") {
      const moved = (axis === "col" ? event.clientX : event.clientY) - held.start;
      const offsets = axis === "col" ? colOff : rowOff;
      setGuide({ axis, at: offsets[held.index] + Math.max(0, held.size + moved) });
    } else if (held.kind === "lines") {
      const index = headerIndex(axis, event);
      update((s) => {
        const { focus } = selectionOf(s);
        if ((axis === "col" ? focus.col : focus.row) === index) return s;
        return wholeLines(axis, held.anchor, index)(s);
      });
    } else if (held.kind === "pointlines") {
      props.onPoint(...lineEnds(axis, held.anchor, headerIndex(axis, event)), held.extend, axis);
    }
  };

  const onHeaderUp = (axis: "row" | "col") => (event: PointerEvent<HTMLDivElement>) => {
    const held = drag.current;
    drag.current = null;
    setGuide(null);
    // The keyboard goes back to the cells, so that Ctrl+Z can undo a resize at once.
    if (headPressed.current) viewport.current?.focus({ preventScroll: true });
    headPressed.current = false;
    if (held?.kind !== "resize") return;
    const moved = (axis === "col" ? event.clientX : event.clientY) - held.start;
    if (moved === 0) return;
    const wanted = Math.max(0, held.size + moved) / zoom;
    // Resizing one of several selected rows or columns resizes them all.
    const whole = axis === "col" ? selected.top === 0 && selected.bottom === sheet.rows - 1 : selected.left === 0 && selected.right === sheet.cols - 1;
    const [low, high] = axis === "col" ? [selected.left, selected.right] : [selected.top, selected.bottom];
    const [from, to] = whole && held.index >= low && held.index <= high ? [low, high] : [held.index, held.index];
    update((s) =>
      change(s, (current) =>
        wanted < 3 ? setHidden(current, axis, from, to, true) : setLineSizes(setHidden(current, axis, from, to, false), axis, from, to, wanted),
      ),
    );
  };

  const onHeaderMenu = (axis: "row" | "col") => (event: React.MouseEvent) => {
    event.preventDefault();
    if (!props.onLeaveEdit()) return;
    const index = headerIndex(axis, event);
    const [low, high] = axis === "col" ? [selected.left, selected.right] : [selected.top, selected.bottom];
    const whole = axis === "col" ? selected.top === 0 && selected.bottom === sheet.rows - 1 : selected.left === 0 && selected.right === sheet.cols - 1;
    if (!whole || index < low || index > high) update(wholeLines(axis, index, index));
    // The menu's commands act on the cells, and so do the keys after them, such as Ctrl+Z.
    viewport.current!.focus({ preventScroll: true });
    props.onMenu(axis, event.clientX, event.clientY);
  };

  const headerFont = `${((11 * 4 * zoom) / 3).toFixed(2)}px Calibri, Carlito, Arial, sans-serif`;
  const headers = (axis: "row" | "col") => {
    const offsets = axis === "col" ? colOff : rowOff;
    const frozen = axis === "col" ? sheet.frozenCols : sheet.frozenRows;
    const first = axis === "col" ? scroll.col : scroll.row;
    const last = axis === "col" ? lastCol : lastRow;
    const shift = axis === "col" ? frozenWidth - colOff[scroll.col] : frozenHeight - rowOff[scroll.row];
    const [low, high] = axis === "col" ? [selected.left, selected.right] : [selected.top, selected.bottom];
    const cells: ReactNode[] = [];
    const also = (selectionOf(session).more ?? []).map((range): [number, number] => (axis === "col" ? [range.left, range.right] : [range.top, range.bottom]));
    const inHeadings = axis === "col" ? filters.filter((block) => block.buttons === -1) : [];
    const add = (index: number, start: number, pinned: boolean) => {
      const length = offsets[index + 1] - offsets[index];
      const hiddenNext = index + 1 < offsets.length - 1 && offsets[index + 2] === offsets[index + 1];
      if (length === 0) return;
      const on = (index >= low && index <= high) || also.some(([from, to]) => index >= from && index <= to);
      cells.push(
        <div
          key={`${pinned ? "p" : "s"}${index}`}
          className={`ss-head ss-head--${axis}${on ? " ss-head--on" : ""}${pinned ? " ss-head--pinned" : ""}${hiddenNext ? " ss-head--gap" : ""}`}
          style={axis === "col" ? { left: start, width: length } : { top: start, height: length }}
        >
          {axis === "col" ? columnName(index) : index + 1}
          {inHeadings.map(
            (block) =>
              index >= block.rows.left &&
              index <= block.rows.right &&
              length >= 20 && <FilterButton key={block.owner} block={block} col={index} style={{ right: 1, bottom: 1 }} />,
          )}
          <span className="ss-head__grip" data-resize={index} />
        </div>,
      );
    };
    for (let index = first; index <= last; index += 1) add(index, offsets[index] + shift, false);
    for (let index = 0; index < frozen; index += 1) add(index, offsets[index], true);
    return cells;
  };

  // ---- Panes ------------------------------------------------------------

  const shared = {
    sheet,
    sheetIndex: session.active,
    calc,
    geometry,
    zoom,
    session,
    highlights: props.highlights,
    fillTo,
    movable: !props.pointing && !selectionOf(session).more?.length,
    editing: props.editing,
    renderEditor: props.renderEditor,
    filters,
    noteShown: hover,
    over: watched ? over : null,
    noteEditing: props.noteEditing,
    onNoteDone: props.onNoteDone,
  };
  const rowGroups = sheet.outline.showRows ? sheet.outline.rows : [];
  const colGroups = sheet.outline.showCols ? sheet.outline.cols : [];
  const outWidth = gutterSize(rowGroups);
  const outHeight = gutterSize(colGroups);
  const along = (axis: "row" | "col") => {
    const band = axis === "row" ? rowBand : colBand;
    return (line: number) => toView(band, band.offsets[Math.max(0, Math.min(line, band.offsets.length - 1))]);
  };
  const fold = (axis: "row" | "col") => (index: number, folded: boolean) => {
    if (props.onLeaveEdit()) update((s) => change(s, (each) => foldGroup(each, axis, index, folded)));
  };
  const level = (axis: "row" | "col") => (depth: number) => {
    if (props.onLeaveEdit()) update((s) => change(s, (each) => showLevel(each, axis, depth)));
  };
  // One or two bands each way: what is frozen at the start, and what scrolls.
  type Strip = { name: string; at: number; size: number; origin: number; lines: [number, number] };
  const strips = (band: Band, last: number, frozenSize: number): Strip[] => [
    { name: "scroll", at: frozenSize, size: Math.max(0, tailOf(band) - frozenSize), origin: band.offsets[band.first], lines: [band.first, last] },
    ...(band.frozen > 0 ? [{ name: "start", at: 0, size: frozenSize, origin: 0, lines: [0, band.frozen - 1] as [number, number] }] : []),
  ];
  const rowStrips = strips(rowBand, lastRow, frozenHeight);
  const colStrips = strips(colBand, lastCol, frozenWidth);

  return (
    <div
      className={`ss-grid${session.view.rowHeaders ? "" : " ss-grid--no-rows"}${session.view.colHeaders ? "" : " ss-grid--no-cols"}`}
      style={{ "--ss-row-head": `${Math.round(ROW_HEADER_WIDTH * zoom)}px`, "--ss-col-head": `${Math.round(COL_HEADER_HEIGHT * zoom)}px`, "--ss-out-w": `${outWidth}px`, "--ss-out-h": `${outHeight}px` } as CSSProperties}
    >
      {(outWidth > 0 || outHeight > 0) && <div className="ss-outline ss-outline__blank" />}
      {outWidth > 0 && (
        <>
          <OutlineLevels axis="row" groups={rowGroups} onLevel={level("row")} />
          <OutlineGutter axis="row" groups={rowGroups} after={sheet.outline.below} size={sheet.rows} at={along("row")} onFold={fold("row")} />
        </>
      )}
      {outHeight > 0 && (
        <>
          <OutlineLevels axis="col" groups={colGroups} onLevel={level("col")} />
          <OutlineGutter axis="col" groups={colGroups} after={sheet.outline.right} size={sheet.cols} at={along("col")} onFold={fold("col")} />
        </>
      )}
      <div
        className="ss-corner"
        onPointerDown={() => {
          if (props.onLeaveEdit()) update((s) => select(s, { row: 0, col: 0 }, { row: sheet.rows - 1, col: sheet.cols - 1 }));
        }}
        onContextMenu={(event) => {
          event.preventDefault();
          if (props.onLeaveEdit()) props.onMenu("corner", event.clientX, event.clientY, { row: 0, col: 0 });
        }}
      />
      <div
        className="ss-heads ss-heads--col"
        style={{ font: headerFont }}
        onPointerDown={onHeaderDown("col")}
        onMouseDown={keepCaret}
        onPointerMove={onHeaderMove("col")}
        onPointerUp={onHeaderUp("col")}
        onContextMenu={onHeaderMenu("col")}
      >
        {headers("col")}
      </div>
      <div
        className="ss-heads ss-heads--row"
        style={{ font: headerFont }}
        onPointerDown={onHeaderDown("row")}
        onMouseDown={keepCaret}
        onPointerMove={onHeaderMove("row")}
        onPointerUp={onHeaderUp("row")}
        onContextMenu={onHeaderMenu("row")}
      >
        {headers("row")}
      </div>
      <div
        ref={viewport}
        className={`ss-cells${props.pointing ? " ss-cells--pointing" : ""}${fillTo?.moves ? " ss-cells--moving" : ""}`}
        tabIndex={0}
        role="grid"
        aria-label={`${sheet.name} cells`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onPointerLeave={() => {
          setHover(null);
          setOver(null);
        }}
        onMouseDown={keepCaret}
        onDoubleClick={(event) => {
          // The grid holds the pointer, so it is told of a double-click on the handle.
          if (onHandle.current) fillDown();
          else if (onEdge.current) return;
          else if (!(event.target as HTMLElement).closest(".ss-editor, .ss-handle, .ss-filterbtn, .ss-tablegrip, .ss-note")) props.onStartEdit();
        }}
        onContextMenu={(event) => {
          event.preventDefault();
          if ((event.target as HTMLElement).closest(".ss-editor, .ss-note--edit")) return;
          if (!props.onLeaveEdit()) return;
          const cell = cellAt(event.clientX, event.clientY);
          const inside = cell.row >= selected.top && cell.row <= selected.bottom && cell.col >= selected.left && cell.col <= selected.right;
          if (!inside) update((s) => select(s, cell));
          const merged = mergeAt(sheet, cell.row, cell.col);
          props.onMenu("cell", event.clientX, event.clientY, inside ? activeCell(session) : merged ? { row: merged.top, col: merged.left } : cell);
        }}
        {...props.viewportProps}
      >
        {rowStrips.map((down) =>
          colStrips.map((across) => (
            <Pane
              key={`${down.name}:${across.name}`}
              {...shared}
              box={{ left: across.at, top: down.at, width: across.size, height: down.size }}
              originX={across.origin}
              originY={down.origin}
              rows={down.lines}
              cols={across.lines}
            />
          )),
        )}
        {sheet.frozenRows > 0 && <i className="ss-freeze" style={{ left: 0, top: frozenHeight, width: "100%", height: 1 }} />}
        {sheet.frozenCols > 0 && <i className="ss-freeze" style={{ left: frozenWidth, top: 0, width: 1, height: "100%" }} />}
        {guide && (
          <i
            className="ss-guide"
            style={
              guide.axis === "col"
                ? { left: toView(colBand, guide.at), top: 0, width: 1, height: "100%" }
                : { top: toView(rowBand, guide.at), left: 0, height: 1, width: "100%" }
            }
          />
        )}
      </div>
      <div ref={vertical} className="ss-bar ss-bar--v" onScroll={onBarScroll}>
        <div style={{ height: `calc(100% + ${maxScrollY}px)`, width: 1 }} />
      </div>
      <div className="ss-bottom">
        {props.tabs}
        <div ref={horizontal} className="ss-bar ss-bar--h" onScroll={onBarScroll}>
          <div style={{ width: `calc(100% + ${maxScrollX}px)`, height: 1 }} />
        </div>
      </div>
    </div>
  );
});

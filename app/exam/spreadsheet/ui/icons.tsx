/**
 * The spreadsheet's pictures. Most are Lucide icons (ISC licence,
 * https://lucide.dev, see THIRD_PARTY_NOTICES.md). The few Lucide has no
 * match for are drawn here on its 24-unit grid with round ends, and the
 * border pictures in the Border menu are diagrams drawn on a 16-unit grid.
 *
 * The stylesheet sets their color and line weight: .ss-icon for the ribbon
 * and the menus, .ss-ci for the small marks in the formula bar, sheet tabs,
 * status bar and group corners, which take the color of their button.
 */
import {
  AArrowDown,
  AArrowUp,
  AlignVerticalJustifyCenter,
  AlignVerticalJustifyEnd,
  AlignVerticalJustifyStart,
  ArrowDownAZ,
  ArrowDownRight,
  ArrowDownToLine,
  ArrowDownZA,
  ArrowRightToLine,
  ArrowUpDown,
  Baseline,
  Bold,
  BookOpenText,
  Braces,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  CircleDollarSign,
  CirclePlus,
  Columns3,
  CopyX,
  Eraser,
  Funnel,
  FunnelX,
  Grid2x2,
  Grid2x2Plus,
  Grid2x2X,
  Grid3x3,
  Group,
  Highlighter,
  Italic,
  Layers,
  ListChecks,
  ListFilter,
  ListIndentDecrease,
  ListIndentIncrease,
  Minus,
  MoveHorizontal,
  MoveVertical,
  PaintBucket,
  Palette,
  Percent,
  Pi,
  Plus,
  RefreshCw,
  Rows3,
  Scan,
  ScanSearch,
  Search,
  Sheet,
  Sigma,
  Snowflake,
  Split,
  SquareDashedMousePointer,
  SquareFunction,
  SquareMinus,
  SquarePlus,
  SquareSigma,
  SquareSplitHorizontal,
  SunSnow,
  Table,
  TableCellsMerge,
  TableProperties,
  Tags,
  TextAlignCenter,
  TextAlignEnd,
  TextAlignStart,
  TextSearch,
  TriangleAlert,
  Type,
  Underline,
  Ungroup,
  WrapText,
  X,
  ZoomIn,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

const small = (Icon: LucideIcon) => <Icon className="ss-icon" size={18} aria-hidden="true" />;
const large = (Icon: LucideIcon) => <Icon className="ss-icon ss-icon--large" size={28} aria-hidden="true" />;
const mark = (Icon: LucideIcon) => <Icon className="ss-ci" aria-hidden="true" />;

/** A picture drawn here in Lucide's manner, at the size of a small icon. */
function drawn(body: ReactNode) {
  return (
    <svg
      className="ss-icon"
      viewBox="0 0 24 24"
      width="18"
      height="18"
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

export const icon = {
  /** Text set at an angle: a tilted A over an arrow that climbs to the right. */
  orientation: drawn(
    <>
      <g transform="rotate(-40 9 9)">
        <path d="M4.5 13.5 9 3.5l4.5 10M6.2 10h5.6" />
      </g>
      <path d="M9 21 20 10M14.5 10H20v5.5" />
    </>,
  ),
  alignTop: small(AlignVerticalJustifyStart),
  alignMiddle: small(AlignVerticalJustifyCenter),
  alignBottom: small(AlignVerticalJustifyEnd),
  alignLeft: small(TextAlignStart),
  alignCenter: small(TextAlignCenter),
  alignRight: small(TextAlignEnd),
  indentLess: small(ListIndentDecrease),
  indentMore: small(ListIndentIncrease),
  wrap: small(WrapText),
  merge: small(TableCellsMerge),
  borders: small(Grid2x2),
  bucket: small(PaintBucket),
  sum: small(Sigma),
  fillDown: small(ArrowDownToLine),
  eraser: small(Eraser),
  sortUp: small(ArrowDownAZ),
  sortDown: small(ArrowDownZA),
  filter: small(Funnel),
  filterClear: small(FunnelX),
  filterAgain: small(RefreshCw),
  find: small(Search),
  goTo: small(ArrowRightToLine),
  rows: small(Rows3),
  cols: small(Columns3),
  cells: small(Grid3x3),
  sheet: small(Sheet),
  height: small(MoveVertical),
  width: small(MoveHorizontal),
  /** As in Excel and the exam: .0 becomes .00, with the arrow pointing left... */
  decimalMore: drawn(
    <>
      <path d="M11 6.5H2.5M5.5 3.5l-3 3 3 3M14 10h.01M7 21h.01" />
      <rect x="17" y="3" width="4.5" height="7" rx="2.25" />
      <rect x="10" y="14" width="4.5" height="7" rx="2.25" />
      <rect x="17" y="14" width="4.5" height="7" rx="2.25" />
    </>,
  ),
  /** ...and .00 becomes .0, with the arrow pointing right. */
  decimalLess: drawn(
    <>
      <path d="M7 10h.01M2.5 17.5H11M8 14.5l3 3-3 3M14 21h.01" />
      <rect x="10" y="3" width="4.5" height="7" rx="2.25" />
      <rect x="17" y="3" width="4.5" height="7" rx="2.25" />
      <rect x="17" y="14" width="4.5" height="7" rx="2.25" />
    </>,
  ),
  chevronUp: small(ChevronUp),
  chevronDown: small(ChevronDown),
  chevronLeft: small(ChevronLeft),
  chevronRight: small(ChevronRight),
  showDetail: small(SquarePlus),
  hideDetail: small(SquareMinus),

  // ---- The large ones --------------------------------------------------

  styles: large(Palette),
  conditional: large(Highlighter),
  textToColumns: large(SquareSplitHorizontal),
  validation: large(ListChecks),
  group: large(Group),
  ungroup: large(Ungroup),
  subtotal: large(SquareSigma),
  insertCells: large(Grid2x2Plus),
  deleteCells: large(Grid2x2X),
  formatCells: large(TableProperties),
  sortFilter: large(ListFilter),
  findLarge: large(Search),
  table: large(Table),
  fx: large(SquareFunction),
  customSort: large(ArrowUpDown),
  filterLarge: large(Funnel),
  duplicates: large(CopyX),
  zoom: large(ZoomIn),
  zoomFull: large(Scan),
  zoomSelection: large(ScanSearch),
  freeze: large(Snowflake),
  unfreeze: large(SunSnow),
  selectionPane: large(Layers),
  nameManager: large(Tags),
  showFormulas: large(Braces),
};

/** The shelves of the function library on the Formulas tab. */
export const library = {
  autosum: large(Sigma),
  financial: large(CircleDollarSign),
  logical: large(Split),
  text: large(Type),
  date: large(CalendarDays),
  lookup: large(TextSearch),
  math: large(Pi),
  more: large(BookOpenText),
};

export type Shelf = keyof typeof library;

/** The font and number buttons on the Home tab. */
export const glyph = {
  bold: small(Bold),
  italic: small(Italic),
  underline: small(Underline),
  /** A U over two lines. */
  doubleUnderline: drawn(
    <>
      <path d="M7 3.5v5.5a5 5 0 0 0 10 0V3.5" />
      <path d="M5 18h14M5 21.5h14" />
    </>,
  ),
  grow: small(AArrowUp),
  shrink: small(AArrowDown),
  fontColor: small(Baseline),
  percent: small(Percent),
  /** "0,0": the thousands separator between two digits. */
  comma: drawn(
    <>
      <rect x="2.5" y="6" width="5.5" height="10" rx="2.75" />
      <rect x="16" y="6" width="5.5" height="10" rx="2.75" />
      <path d="M12 15.5v1.5a2.5 2.5 0 0 1-1.6 2.3" />
    </>,
  ),
};

/** The small marks around the cells. */
export const chrome = {
  cancel: mark(X),
  accept: mark(Check),
  fx: mark(SquareFunction),
  earlierSheets: mark(ChevronLeft),
  laterSheets: mark(ChevronRight),
  addSheet: mark(CirclePlus),
  zoomOut: mark(Minus),
  zoomIn: mark(Plus),
  launcher: mark(ArrowDownRight),
  close: mark(X),
  warning: mark(TriangleAlert),
  pickRange: mark(SquareDashedMousePointer),
};

/** A square showing which edges a border command draws. */
export function borderIcon(sides: { top?: number; right?: number; bottom?: number; left?: number; inner?: boolean; double?: boolean }) {
  const edge = (weight: number | undefined, d: string) =>
    weight ? <path className="k" d={d} strokeWidth={weight} /> : null;
  return (
    <svg className="ss-icon ss-icon--diagram" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
      <path stroke="#a9a9a9" strokeDasharray="1 1.4" d="M2.5 2.5h11v11h-11zM8 2.5v11M2.5 8h11" />
      {sides.inner && <path className="k" d="M8 2.5v11M2.5 8h11" />}
      {edge(sides.top, "M2 2.5h12")}
      {edge(sides.right, "M13.5 2v12")}
      {edge(sides.left, "M2.5 2v12")}
      {sides.double ? <path className="k" d="M2 12h12M2 14.2h12" /> : edge(sides.bottom, "M2 13.5h12")}
    </svg>
  );
}

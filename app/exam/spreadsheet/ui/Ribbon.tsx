import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

import { Calc } from "../engine/evaluate";
import { FORMATS } from "../engine/format";
import { CATEGORIES, FUNCTIONS, FUNCTION_NAMES } from "../engine/functions";
import type { Category } from "../engine/functions";
import {
  activeCell,
  activeSheet,
  change,
  deleteSheet,
  insertSheet,
  scrollOf,
  scrollTo,
  selectedRange,
  setView,
} from "../engine/session";
import type { ViewOptions } from "../engine/session";
import { DEFAULT_FONT, DEFAULT_FONT_SIZE, updateStyles } from "../engine/workbook";
import type { Border, BorderKind, CellStyle } from "../engine/workbook";
import type { SheetApi } from "./api";
import {
  NUMBER_FORMATS,
  activeStyle,
  autoSum,
  autofit,
  borders,
  clear,
  deleteLines,
  dropDuplicates,
  fill,
  formatLabel,
  hide,
  insertLines,
  isMerged,
  merge,
  orient,
  patchStyle,
  setAlign,
  setFormat,
  setValign,
  sort,
  stepDecimals,
  stepFontSize,
  stepIndent,
  toggleStyle,
  toggleUnderline,
  setControl,
  setLocked,
} from "./commands";
import type { Command } from "./commands";
import { CONTROL_NAMES } from "./moredialogs";
import { groupCommand, splitSource, wholeAxis } from "./datadialogs";
import { autoOutline, clearOutline, setDetail } from "../engine/outline";
import { zoomToSelection } from "./dialogs";
import { borderIcon, glyph, icon, library } from "./icons";
import type { Shelf } from "./icons";
import { TableDesign } from "./TableDesign";
import { TableGallery } from "./TableGallery";
import {
  activeTable,
  attempt,
  clearFilterCommand,
  filterCommand,
  filterIsOn,
  filterIsSet,
  reapplyCommand,
  styleTable,
} from "./tables";
import { FONT_NAMES, FONT_SIZES, fontStack } from "./measure";
import type { MenuItem } from "./Menu";
import { Palette } from "./Palette";
import { ruleMenu } from "./rules";
import { BigButton, BigDrop, Drop, Group, IconButton, caret } from "./ribbonparts";

const TABS = ["Home", "Insert", "Formulas", "Data", "View"] as const;
/** A tab that shows only while the selection is inside a table. */
const TABLE_TAB = "Table Design";
type Tab = (typeof TABS)[number] | typeof TABLE_TAB;

// ---- Named cell styles --------------------------------------------------

const thin = (color: string): Border => ({ style: "thin", color });
const boxed = (color: string): CellStyle => ({
  top: thin(color),
  right: thin(color),
  bottom: thin(color),
  left: thin(color),
});
const INK = "#44546a";

interface NamedStyle {
  name: string;
  style: CellStyle;
  /** Only the number format is set; the cell keeps the rest of its look. */
  formatOnly?: boolean;
}

/** The six theme colors, and their 20%, 40% and 60% tints, as the sample test's spreadsheet offers them. */
const ACCENTS: [string, string, string, string][] = [
  ["#ddebf7", "#bdd7ee", "#9bc3e6", "#5b9bd5"],
  ["#fce5d6", "#f8cbad", "#f4b184", "#ed7d31"],
  ["#ececec", "#dadada", "#c8c8c8", "#a5a5a5"],
  ["#fff3cc", "#ffe699", "#ffd966", "#ffc000"],
  ["#d9e3f2", "#b4c7e7", "#8eacdb", "#4472c4"],
  ["#e3efda", "#c7e0b4", "#abd08e", "#70ad47"],
];
const THEMED: NamedStyle[] = ["20% - ", "40% - ", "60% - ", ""].flatMap((share, shade) =>
  ACCENTS.map((tints, index) => ({
    name: `${share}Accent${index + 1}`,
    style: { fill: tints[shade], color: shade < 2 ? "#000000" : "#ffffff" },
  })),
);

const CELL_STYLES: { group: string; styles: NamedStyle[] }[] = [
  {
    group: "Good, Bad and Neutral",
    styles: [
      { name: "Normal", style: {} },
      { name: "Bad", style: { fill: "#ffc7ce", color: "#9c0006" } },
      { name: "Good", style: { fill: "#c6efce", color: "#006100" } },
      { name: "Neutral", style: { fill: "#ffeb9c", color: "#9c5700" } },
    ],
  },
  {
    group: "Data And Model",
    styles: [
      { name: "Calculation", style: { fill: "#f2f2f2", color: "#fa7d00", bold: true, ...boxed("#7f7f7f") } },
      { name: "Check Cell", style: { fill: "#a5a5a5", color: "#ffffff", bold: true, ...boxed("#3f3f3f") } },
      { name: "Explanatory...", style: { color: "#7f7f7f", italic: true } },
      { name: "Input", style: { fill: "#ffcc99", color: "#3f3f76", ...boxed("#7f7f7f") } },
      { name: "Linked Cell", style: { color: "#fa7d00", bottom: { style: "double", color: "#ff8001" } } },
      { name: "Note", style: { fill: "#ffffcc", ...boxed("#b2b2b2") } },
      { name: "Output", style: { fill: "#f2f2f2", color: "#3f3f3f", bold: true, ...boxed("#3f3f3f") } },
      { name: "Warning Text", style: { color: "#ff0000" } },
    ],
  },
  {
    group: "Titles and Headings",
    styles: [
      { name: "Heading 1", style: { bold: true, size: 15, color: INK, bottom: { style: "thick", color: "#4472c4" } } },
      { name: "Heading 2", style: { bold: true, size: 13, color: INK, bottom: { style: "thick", color: "#a2b8e1" } } },
      { name: "Heading 3", style: { bold: true, color: INK, bottom: { style: "medium", color: "#8ea9db" } } },
      { name: "Heading 4", style: { bold: true, color: INK } },
      { name: "Title", style: { size: 18, color: INK, font: "Cambria" } },
      { name: "Total", style: { bold: true, top: thin("#4472c4"), bottom: { style: "double", color: "#4472c4" } } },
    ],
  },
  {
    group: "Themed Cell Style",
    styles: THEMED,
  },
  {
    group: "Number Format",
    styles: [
      { name: "Comma", style: { format: FORMATS.comma }, formatOnly: true },
      { name: "Comma [0]", style: { format: "#,##0" }, formatOnly: true },
      { name: "Currency", style: { format: FORMATS.currency }, formatOnly: true },
      { name: "Currency [0]", style: { format: "$#,##0" }, formatOnly: true },
      { name: "Percent", style: { format: FORMATS.percentWhole }, formatOnly: true },
    ],
  },
];

/** Gives the selection a named style: its look is replaced, its layout kept. */
const applyNamedStyle =
  ({ style: preset, formatOnly }: NamedStyle): Command =>
  (session) =>
    change(session, (sheet) =>
      updateStyles(sheet, selectedRange(session), (style) => {
        if (formatOnly) return { ...style, ...preset };
        return {
          align: style.align,
          valign: style.valign,
          indent: style.indent,
          wrap: style.wrap,
          format: style.format,
          ...preset,
        };
      }),
    );

function borderCss(border: Border | undefined): string | undefined {
  if (!border) return undefined;
  const width = border.style === "thin" ? 1 : border.style === "medium" ? 2 : 3;
  return `${width}px ${border.style === "double" ? "double" : "solid"} ${border.color}`;
}

function StyleGallery({ onPick }: { onPick: (command: Command) => void }) {
  return (
    <div className="ss-gallery">
      {CELL_STYLES.map((section) => (
        <div key={section.group}>
          <div className="ss-menu__heading">{section.group}</div>
          <div className="ss-gallery__grid">
            {section.styles.map((named) => (
              <button
                key={named.name}
                type="button"
                className="ss-gallery__item"
                title={named.name}
                style={{
                  background: named.style.fill,
                  color: named.style.color,
                  fontWeight: named.style.bold ? 700 : undefined,
                  fontStyle: named.style.italic ? "italic" : undefined,
                  fontSize: named.style.size ? Math.min(named.style.size + 2, 17) : undefined,
                  fontFamily: named.style.font ? fontStack(named.style.font) : undefined,
                  borderTop: borderCss(named.style.top),
                  borderRight: borderCss(named.style.right),
                  borderBottom: borderCss(named.style.bottom),
                  borderLeft: borderCss(named.style.left),
                }}
                onClick={() => onPick(applyNamedStyle(named))}
              >
                {named.name}
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

// ---- Menus --------------------------------------------------------------

const LINE = 1.3;
const HEAVY = 2.4;

const BORDER_MENU: ({ kind: BorderKind; label: string; icon: ReactNode } | null)[] = [
  { kind: "bottom", label: "Bottom Border", icon: borderIcon({ bottom: LINE }) },
  { kind: "top", label: "Top Border", icon: borderIcon({ top: LINE }) },
  { kind: "left", label: "Left Border", icon: borderIcon({ left: LINE }) },
  { kind: "right", label: "Right Border", icon: borderIcon({ right: LINE }) },
  null,
  { kind: "none", label: "No Border", icon: borderIcon({}) },
  {
    kind: "all",
    label: "All Border",
    icon: borderIcon({ top: LINE, right: LINE, bottom: LINE, left: LINE, inner: true }),
  },
  {
    kind: "outside",
    label: "Outside Border",
    icon: borderIcon({ top: LINE, right: LINE, bottom: LINE, left: LINE }),
  },
  {
    kind: "thickBox",
    label: "Thick Box Border",
    icon: borderIcon({ top: HEAVY, right: HEAVY, bottom: HEAVY, left: HEAVY }),
  },
  null,
  { kind: "bottomDouble", label: "Bottom Double Border", icon: borderIcon({ double: true }) },
  { kind: "thickBottom", label: "Thick Bottom Border", icon: borderIcon({ bottom: HEAVY }) },
  { kind: "topBottom", label: "Top and Bottom Border", icon: borderIcon({ top: LINE, bottom: LINE }) },
  {
    kind: "topThickBottom",
    label: "Top and Thick Bottom Border",
    icon: borderIcon({ top: LINE, bottom: HEAVY }),
  },
  {
    kind: "topDoubleBottom",
    label: "Top and Double Bottom Border",
    icon: borderIcon({ top: LINE, double: true }),
  },
];

const LIBRARY: { label: string; shelf: Shelf; category: Category }[] = [
  { label: "Financial", shelf: "financial", category: "Financial" },
  { label: "Logical", shelf: "logical", category: "Logical" },
  { label: "Text", shelf: "text", category: "Text" },
  { label: "Date & Time", shelf: "date", category: "Date and Time" },
  { label: "Lookup & Reference", shelf: "lookup", category: "Lookup and Reference" },
  { label: "Math & Trig", shelf: "math", category: "Math and Trigonometry" },
];

const SUMS = [
  ["Sum", "SUM"],
  ["Average", "AVERAGE"],
  ["Count Numbers", "COUNT"],
  ["Max", "MAX"],
  ["Min", "MIN"],
] as const;

type Toggle = "rowHeaders" | "colHeaders" | "verticalLines" | "horizontalLines" | "tabStrip" | "newTab";

export function Ribbon({ api }: { api: SheetApi }) {
  const { session, calc, run } = api;
  const [picked, setTab] = useState<Tab>("Home");
  const table = activeTable(session);
  const tab: Tab = picked === TABLE_TAB && !table ? "Home" : picked;
  // A table that has just been made brings its own tab forward.
  const knownTables = useRef(new Set<number>());
  useEffect(() => {
    if (table && !knownTables.current.has(table.id)) setTab(TABLE_TAB);
    knownTables.current = new Set(session.workbook.sheets.flatMap((each) => each.tables.map((made) => made.id)));
  }, [table, session.workbook]);
  const filterOn = filterIsOn(session);
  const filterSet = filterIsSet(session);
  const filterItems: MenuItem[] = [
    { label: "Filter", icon: icon.filter, checked: filterOn || undefined, onPick: () => run(filterCommand) },
    { label: "Clear Filter", icon: icon.filterClear, disabled: !filterSet, onPick: () => run(clearFilterCommand) },
    { label: "Reapply", icon: icon.filterAgain, disabled: !filterOn, onPick: () => run(reapplyCommand) },
  ];
  const [collapsed, setCollapsed] = useState(false);
  const strip = useRef<HTMLDivElement>(null);
  // Which ends of the strip have commands scrolled out of sight.
  const [more, setMore] = useState({ left: false, right: false });
  const style = activeStyle(session);
  const sheet = activeSheet(session);
  const view = session.view;
  const merged = isMerged(session);

  const measure = () => {
    const element = strip.current;
    if (!element) return;
    const left = element.scrollLeft > 0;
    const right = element.scrollLeft + element.clientWidth < element.scrollWidth - 1;
    setMore((now) => (now.left === left && now.right === right ? now : { left, right }));
  };
  useLayoutEffect(() => {
    if (strip.current) strip.current.scrollLeft = 0;
    measure();
  }, [tab, collapsed]);
  useEffect(() => {
    const element = strip.current;
    if (!element) return;
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, [collapsed]);
  const slide = (by: number) => {
    const element = strip.current;
    if (!element) return;
    element.scrollLeft += by;
    measure();
  };

  const sum = (name: string) => {
    const result = autoSum(session, calc, name);
    if ("entry" in result) api.enter(result.entry, result.select);
    else {
      run((s) => {
        const totaled = autoSum(s, calc, name);
        return "entry" in totaled ? s : totaled.session;
      });
    }
  };
  const functionItems = (category: Category): MenuItem[] =>
    FUNCTION_NAMES.filter((name) => FUNCTIONS[name].category === category).map((name) => ({
      label: name,
      onPick: () => api.enter(`=${name}(`),
    }));
  const show = (patch: Partial<ViewOptions>) => run((s) => setView(s, patch));
  const freeze = (rows: number, cols: number) =>
    run((s) => {
      const frozen = change(s, (current) => ({ ...current, frozenRows: rows, frozenCols: cols }));
      return scrollTo(frozen, rows, cols);
    });
  /** Holds the last rows or columns in place; the view stays where it is, short of them. */
  const freezeEnd = (lines: { frozenEndRows?: number; frozenEndCols?: number }) =>
    run((s) => {
      const frozen = change(s, (current) => ({ ...current, ...lines }));
      const now = activeSheet(frozen);
      const view = scrollOf(frozen);
      return scrollTo(frozen, Math.min(view.row, now.rows - now.frozenEndRows - 1), Math.min(view.col, now.cols - now.frozenEndCols - 1));
    });
  const palette = (none: string, now: string | undefined, pick: (color: string | undefined) => CellStyle) => (): MenuItem[] => [
    {
      kind: "custom",
      render: (close) => (
        <Palette
          none={none}
          onPick={(color) => {
            close();
            run(patchStyle(pick(color)));
          }}
          onMore={() => {
            close();
            api.open("moreColors", { color: now, onPick: (color: string) => run(patchStyle(pick(color))) });
          }}
        />
      ),
    },
  ];

  const home = (
    <>
      <Group label="Fonts" onLaunch={() => api.open("formatCells", "Font")}>
        <div className="ss-rows">
          <div className="ss-row">
            <Drop
              title="Font Family"
              className="ss-rb ss-combo ss-combo--font"
              maxHeight={320}
              items={() =>
                FONT_NAMES.map((name) => ({
                  label: name,
                  checked: (style.font ?? DEFAULT_FONT) === name,
                  style: { fontFamily: fontStack(name), fontSize: 14 },
                  onPick: () => run(patchStyle({ font: name === DEFAULT_FONT ? undefined : name })),
                }))
              }
            >
              <span>{style.font ?? DEFAULT_FONT}</span>
              {caret}
            </Drop>
            <Drop
              title="Font Size"
              className="ss-rb ss-combo ss-combo--size"
              maxHeight={320}
              items={() =>
                FONT_SIZES.map((size) => ({
                  label: String(size),
                  checked: (style.size ?? DEFAULT_FONT_SIZE) === size,
                  onPick: () => run(patchStyle({ size: size === DEFAULT_FONT_SIZE ? undefined : size })),
                }))
              }
            >
              <span>{style.size ?? DEFAULT_FONT_SIZE}</span>
              {caret}
            </Drop>
            <IconButton title="Increase Font Size" onClick={() => run(stepFontSize(1))}>
              {glyph.grow}
            </IconButton>
            <IconButton title="Decrease Font Size" onClick={() => run(stepFontSize(-1))}>
              {glyph.shrink}
            </IconButton>
          </div>
          <div className="ss-row ss-row--apart">
            <IconButton title="Bold" pressed={!!style.bold} onClick={() => run(toggleStyle("bold"))}>
              {glyph.bold}
            </IconButton>
            <IconButton title="Italic" pressed={!!style.italic} onClick={() => run(toggleStyle("italic"))}>
              {glyph.italic}
            </IconButton>
            <IconButton
              title="Underline"
              pressed={style.underline === "single"}
              onClick={() => run(toggleUnderline("single"))}
            >
              {glyph.underline}
            </IconButton>
            <IconButton
              title="Double Underline"
              pressed={style.underline === "double"}
              onClick={() => run(toggleUnderline("double"))}
            >
              {glyph.doubleUnderline}
            </IconButton>
            <i className="ss-rule" />
            <Drop
              title="Border"
              className="ss-rb ss-rb--split"
              items={() => [
                ...BORDER_MENU.map(
                  (entry): MenuItem =>
                    entry === null
                      ? { kind: "separator" }
                      : { label: entry.label, icon: entry.icon, onPick: () => run(borders(entry.kind)) },
                ),
                { kind: "separator" },
                { label: "More Borders...", onPick: () => api.open("formatCells", "Border") },
              ]}
            >
              {icon.borders}
              {caret}
            </Drop>
            <i className="ss-rule" />
            <Drop
              title="Background Color"
              className="ss-rb ss-rb--icon"
              menuClass="ss-menu--plain"
              items={palette("No Color", style.fill, (color) => ({ fill: color, pattern: undefined, gradient: undefined }))}
            >
              <span className="ss-inked" style={{ borderColor: style.fill ?? "#ffffff" }}>
                {icon.bucket}
              </span>
            </Drop>
            <Drop
              title="Font Color"
              className="ss-rb ss-rb--icon"
              menuClass="ss-menu--plain"
              items={palette("Automatic", style.color, (color) => ({ color }))}
            >
              <span className="ss-inked" style={{ borderColor: style.color ?? "#000000" }}>
                {glyph.fontColor}
              </span>
            </Drop>
          </div>
        </div>
      </Group>

      <Group label="Alignment" onLaunch={() => api.open("formatCells", "Alignment")}>
        <div className="ss-rows">
          <div className="ss-row ss-row--apart">
            <IconButton
              title="Top Align"
              pressed={(style.valign ?? "top") === "top"}
              onClick={() => run(setValign("top"))}
            >
              {icon.alignTop}
            </IconButton>
            <IconButton
              title="Middle Align"
              pressed={style.valign === "middle"}
              onClick={() => run(setValign("middle"))}
            >
              {icon.alignMiddle}
            </IconButton>
            <IconButton
              title="Bottom Align"
              pressed={style.valign === "bottom"}
              onClick={() => run(setValign("bottom"))}
            >
              {icon.alignBottom}
            </IconButton>
            <i className="ss-rule" />
            <Drop
              title="Orientation"
              className="ss-rb ss-rb--split"
              items={() => [
                { label: "Angle Counterclockwise", checked: style.rotation === 45 || undefined, onPick: () => run(orient("counter")) },
                { label: "Angle Clockwise", checked: style.rotation === -45 || undefined, onPick: () => run(orient("clockwise")) },
                { label: "Vertical Text", checked: style.stacked || undefined, onPick: () => run(orient("vertical")) },
                { label: "Rotate Text Up", checked: style.rotation === 90 || undefined, onPick: () => run(orient("up")) },
                { label: "Rotate Text Down", checked: style.rotation === -90 || undefined, onPick: () => run(orient("down")) },
                { kind: "separator" },
                { label: "Format Cell Alignment", onPick: () => api.open("formatCells", "Alignment") },
              ]}
            >
              {icon.orientation}
              {caret}
            </Drop>
          </div>
          <div className="ss-row ss-row--apart">
            <IconButton title="Left Align" pressed={style.align === "left"} onClick={() => run(setAlign("left"))}>
              {icon.alignLeft}
            </IconButton>
            <IconButton
              title="Center Align"
              pressed={style.align === "center"}
              onClick={() => run(setAlign("center"))}
            >
              {icon.alignCenter}
            </IconButton>
            <IconButton
              title="Right Align"
              pressed={style.align === "right"}
              onClick={() => run(setAlign("right"))}
            >
              {icon.alignRight}
            </IconButton>
            <i className="ss-rule" />
            <IconButton title="Decrease Indent" onClick={() => run(stepIndent(-1))}>
              {icon.indentLess}
            </IconButton>
            <IconButton title="Increase Indent" onClick={() => run(stepIndent(1))}>
              {icon.indentMore}
            </IconButton>
          </div>
        </div>
        <div className="ss-rows ss-rows--text">
          <div className="ss-row">
            <button
              type="button"
              title="Wrap Text"
              aria-pressed={!!style.wrap}
              className={`ss-rb ss-rb--text${style.wrap ? " ss-rb--on" : ""}`}
              onClick={() => run(toggleStyle("wrap"))}
            >
              {icon.wrap}
              <span>Wrap Text</span>
            </button>
          </div>
          <div className="ss-row">
            <button
              type="button"
              title="Merge & Center"
              aria-pressed={merged}
              className={`ss-rb ss-rb--text ss-rb--lead${merged ? " ss-rb--on" : ""}`}
              onClick={() => run(merge("toggle"))}
            >
              {icon.merge}
              <span>Merge &amp; Center</span>
            </button>
            <Drop
              title="Merge options"
              className="ss-rb ss-rb--tail"
              items={() => [
                { label: "Merge & Center", icon: icon.merge, onPick: () => run(merge("center")) },
                { label: "Merge Across", onPick: () => run(merge("across")) },
                { label: "Merge Cells", onPick: () => run(merge("cells")) },
                { label: "Unmerge Cells", onPick: () => run(merge("unmerge")) },
              ]}
            >
              {caret}
            </Drop>
          </div>
        </div>
      </Group>

      <Group label="Numbers" onLaunch={() => api.open("formatCells", "Number")}>
        <div className="ss-rows">
          <div className="ss-row">
            <Drop
              title="Number Format"
              className="ss-rb ss-combo ss-combo--format"
              items={() => [
                ...NUMBER_FORMATS.map(
                  (each): MenuItem => ({
                    label: each.label,
                    checked: formatLabel(style.format, style.typedFormat) === each.label,
                    onPick: () => run(setFormat(each.code)),
                  }),
                ),
                { kind: "separator" },
                { label: "More Number Formats...", onPick: () => api.open("formatCells", "Number") },
              ]}
            >
              <span>{formatLabel(style.format, style.typedFormat)}</span>
              {caret}
            </Drop>
          </div>
          <div className="ss-row ss-row--apart">
            <IconButton title="Percent Style" onClick={() => run(setFormat(FORMATS.percentWhole))}>
              {glyph.percent}
            </IconButton>
            <IconButton title="Comma Style" onClick={() => run(setFormat(FORMATS.comma))}>
              {glyph.comma}
            </IconButton>
            <i className="ss-rule" />
            <IconButton title="Increase Decimal" onClick={() => run(stepDecimals(1, calc))}>
              {icon.decimalMore}
            </IconButton>
            <IconButton title="Decrease Decimal" onClick={() => run(stepDecimals(-1, calc))}>
              {icon.decimalLess}
            </IconButton>
          </div>
        </div>
      </Group>

      <Group label="Styles">
        <BigDrop title="Conditional Format" label="Conditional Format" icon={icon.conditional} menuClass="ss-menu--rules" maxHeight={520} items={() => ruleMenu(api)} />
        <BigDrop
          title="Format Table"
          label="Format Table"
          icon={icon.table}
          menuClass="ss-menu--plain"
          maxHeight={420}
          items={() => [
            {
              kind: "custom",
              render: (close) => (
                <TableGallery
                  current={table?.style}
                  onPick={(look) => {
                    close();
                    attempt(api, styleTable(look));
                  }}
                />
              ),
            },
          ]}
        />
        <BigDrop
          title="Cell Styles"
          label="Cell Styles"
          icon={icon.styles}
          menuClass="ss-menu--plain"
          items={() => [
            {
              kind: "custom",
              render: (close) => (
                <StyleGallery
                  onPick={(command) => {
                    close();
                    run(command);
                  }}
                />
              ),
            },
          ]}
        />
        <BigDrop
          title="Cell Editors"
          label="Cell Editors"
          icon={icon.cellEditors}
          items={() => [
            {
              label: "Cell Type",
              submenu: [
                ...(["button", "checkbox", "combo"] as const).map((kind) => ({ label: CONTROL_NAMES[kind], onPick: () => api.open("cellType", kind) })),
                { kind: "separator" as const },
                ...(["checks", "radios", "buttons"] as const).map((kind) => ({ label: CONTROL_NAMES[kind], onPick: () => api.open("cellType", kind) })),
                { kind: "separator" as const },
                { label: "Clear CellType", onPick: () => run(setControl(undefined)) },
              ],
            },
          ]}
        />
      </Group>

      <Group label="Cells">
        <BigDrop
          title="Insert"
          label="Insert"
          icon={icon.insertCells}
          items={() => [
            { label: "Insert Cells...", icon: icon.cells, onPick: () => api.open("insertCells") },
            { label: "Insert Sheet Rows", icon: icon.rows, onPick: () => run(insertLines("row")) },
            { label: "Insert Sheet Columns", icon: icon.cols, onPick: () => run(insertLines("col")) },
            { label: "Insert Sheet", icon: icon.sheet, onPick: () => run((s) => insertSheet(s, s.active)) },
          ]}
        />
        <BigDrop
          title="Delete"
          label="Delete"
          icon={icon.deleteCells}
          items={() => [
            { label: "Delete Cells...", icon: icon.cells, onPick: () => api.open("deleteCells") },
            { label: "Delete Sheet Rows", icon: icon.rows, onPick: () => run(deleteLines("row")) },
            { label: "Delete Sheet Columns", icon: icon.cols, onPick: () => run(deleteLines("col")) },
            {
              label: "Delete Sheet",
              icon: icon.sheet,
              disabled: session.workbook.sheets.length < 2,
              onPick: () => run((s) => deleteSheet(s)),
            },
          ]}
        />
        <BigDrop
          title="Format"
          label="Format"
          icon={icon.formatCells}
          items={() => [
            { label: "Row Height...", icon: icon.height, onPick: () => api.open("rowHeight") },
            { label: "AutoFit Row Height", onPick: () => run(autofit("row", calc)) },
            { label: "Default Height...", onPick: () => api.open("defaultHeight") },
            { kind: "separator" },
            { label: "Column Width...", icon: icon.width, onPick: () => api.open("colWidth") },
            { label: "AutoFit Column Width", onPick: () => run(autofit("col", calc)) },
            { label: "Default Width...", onPick: () => api.open("defaultWidth") },
            { kind: "separator" },
            { label: "Hide Rows", onPick: () => run(hide("row", true)) },
            { label: "Hide Columns", onPick: () => run(hide("col", true)) },
            { label: "Unhide Rows", onPick: () => run(hide("row", false)) },
            { label: "Unhide Columns", onPick: () => run(hide("col", false)) },
            { kind: "separator" },
            { label: "Headers...", onPick: () => api.open("headers") },
            sheet.protection
              ? { label: "Unprotect Sheet", onPick: () => run((s) => change(s, (each) => ({ ...each, protection: null }))) }
              : { label: "Protect Sheet...", onPick: () => api.open("protect") },
            style.unlocked ? { label: "Lock Cells", onPick: () => run(setLocked(true)) } : { label: "Unlock Cells", onPick: () => run(setLocked(false)) },
          ]}
        />
      </Group>

      <Group label="Editing">
        <div className="ss-rows ss-rows--three">
          <div className="ss-row">
            <button type="button" title="Sum" className="ss-rb ss-rb--text ss-rb--lead" onClick={() => sum("SUM")}>
              {icon.sum}
              <span>Sum</span>
            </button>
            <Drop
              title="Sum options"
              className="ss-rb ss-rb--tail"
              items={() =>
                SUMS.map(([label, name], index) => ({
                  label,
                  icon: index === 0 ? icon.sum : undefined,
                  onPick: () => sum(name),
                }))
              }
            >
              {caret}
            </Drop>
          </div>
          <div className="ss-row">
            <Drop
              title="Fill"
              className="ss-rb ss-rb--text"
              items={() => [
                { label: "Down", onPick: () => run(fill("down")) },
                { label: "Right", onPick: () => run(fill("right")) },
                { label: "Up", onPick: () => run(fill("up")) },
                { label: "Left", onPick: () => run(fill("left")) },
                { label: "Series...", onPick: () => api.open("series") },
              ]}
            >
              {icon.fillDown}
              <span>Fill</span>
              {caret}
            </Drop>
          </div>
          <div className="ss-row">
            <Drop
              title="Clear"
              className="ss-rb ss-rb--text"
              items={() => [
                { label: "Clear All", icon: icon.eraser, onPick: () => run(clear("all")) },
                { label: "Clear Format", onPick: () => run(clear("format")) },
                { label: "Clear Content", onPick: () => run(clear("content")) },
                { label: "Clear Comments", onPick: () => run(clear("comments")) },
              ]}
            >
              {icon.eraser}
              <span>Clear</span>
              {caret}
            </Drop>
          </div>
        </div>
        <BigDrop
          title="Sort & Filter"
          label="Sort & Filter"
          icon={icon.sortFilter}
          items={() => [
            { label: "Sort A to Z", icon: icon.sortUp, onPick: () => run(sort(calc, "ascending")) },
            { label: "Sort Z to A", icon: icon.sortDown, onPick: () => run(sort(calc, "descending")) },
            { label: "Custom Sort...", onPick: () => api.open("sort") },
            { kind: "separator" },
            ...filterItems,
          ]}
        />
        <BigDrop
          title="Find"
          label="Find"
          icon={icon.findLarge}
          items={() => [
            { label: "Find...", icon: icon.find, onPick: () => api.open("find") },
            { label: "Replace...", onPick: () => api.open("replace") },
            { label: "Go To...", icon: icon.goTo, onPick: () => api.open("goto") },
            { label: "Go To Special...", onPick: () => api.open("goToSpecial") },
          ]}
        />
      </Group>
    </>
  );

  const insert = (
    <Group label="Tables">
      <BigButton title="Table" label="Table" icon={icon.table} onClick={() => api.open("createTable")} />
    </Group>
  );

  const formulas = (
    <>
      <Group label="Functions">
        <BigButton
          title="Insert Function"
          label="Insert Function"
          icon={icon.fx}
          onClick={() => api.open("function")}
        />
      </Group>
      <Group label="Functions Library">
        <BigDrop
          title="AutoSum"
          label="AutoSum"
          icon={library.autosum}
          items={() => SUMS.map(([label, name]) => ({ label, onPick: () => sum(name) }))}
        />
        {LIBRARY.map((shelf) => (
          <BigDrop
            key={shelf.label}
            title={shelf.label}
            label={shelf.label}
            icon={library[shelf.shelf]}
            maxHeight={330}
            items={() => functionItems(shelf.category)}
          />
        ))}
        <BigDrop
          title="More Functions"
          label="More Functions"
          icon={library.more}
          items={() =>
            CATEGORIES.filter((category) => !LIBRARY.some((shelf) => shelf.category === category)).map(
              (category) => ({ label: category, submenu: functionItems(category) }),
            )
          }
        />
      </Group>
      <Group label="Names">
        <BigButton title="Name Manager" label="Name Manager" icon={icon.nameManager} onClick={() => api.open("names")} />
      </Group>
      <Group label="Formula Auditing">
        <BigButton
          title="Show Formulas"
          label="Show Formulas"
          icon={icon.showFormulas}
          pressed={view.showFormulas}
          onClick={() => show({ showFormulas: !view.showFormulas })}
        />
      </Group>
    </>
  );

  const grouping = (on: boolean) => {
    const axis = wholeAxis(session);
    if (axis) run(groupCommand(axis, on));
    else api.open("group", on ? "group" : "ungroup");
  };
  const detail = (show: boolean) =>
    run((s) => {
      const picked = selectedRange(s);
      const target = activeSheet(s);
      const done = setDetail(target, "row", picked.top, picked.bottom, show) ?? setDetail(target, "col", picked.left, picked.right, show);
      return done ? change(s, () => done) : s;
    });

  const data = (
    <>
      <Group label="Sort & Filter">
        <div className="ss-rows">
          <div className="ss-row">
            <IconButton title="Sort A to Z" onClick={() => run(sort(calc, "ascending"))}>
              {icon.sortUp}
            </IconButton>
          </div>
          <div className="ss-row">
            <IconButton title="Sort Z to A" onClick={() => run(sort(calc, "descending"))}>
              {icon.sortDown}
            </IconButton>
          </div>
        </div>
        <BigButton title="Custom Sort..." label="Sort" icon={icon.customSort} onClick={() => api.open("sort")} />
        <BigButton title="Filter" label="Filter" icon={icon.filterLarge} pressed={filterOn} onClick={() => run(filterCommand)} />
        <div className="ss-rows">
          <button type="button" className="ss-rb ss-rb--wide" title="Clear Filter" disabled={!filterSet} onClick={() => run(clearFilterCommand)}>
            {icon.filterClear}
            <span>Clear</span>
          </button>
          <button type="button" className="ss-rb ss-rb--wide" title="Reapply" disabled={!filterOn} onClick={() => run(reapplyCommand)}>
            {icon.filterAgain}
            <span>Reapply</span>
          </button>
        </div>
      </Group>
      <Group label="Data Tools">
        <BigButton title="Text to Columns" label="Text to Columns" icon={icon.textToColumns} onClick={() => (splitSource(session) ? api.open("textToColumns") : api.tell("No data was selected to parse."))} />
        <BigButton
          title="Remove Duplicates"
          label="Remove Duplicates"
          icon={icon.duplicates}
          onClick={() =>
            run((s) => {
              // The rows are compared as they stand once any entry being typed is in.
              const result = dropDuplicates(s, new Calc(s.workbook));
              const rows = result.removed === 1 ? "row was" : "rows were";
              const message =
                result.removed === 0
                  ? "No duplicate rows were found."
                  : `${result.removed} duplicate ${rows} removed; ${result.kept} unique rows remain.`;
              queueMicrotask(() => api.tell(message));
              return result.session;
            })
          }
        />
        <BigDrop
          title="Data Validation"
          label="Data Validation"
          icon={icon.validation}
          items={() => [
            { label: "Data Validation", onPick: () => api.open("validation") },
            { label: "Circle Invalid Data", onPick: () => run((s) => change(s, (each) => ({ ...each, circled: true }))) },
            { label: "Clear Invalid Circles", onPick: () => run((s) => change(s, (each) => ({ ...each, circled: false }))) },
          ]}
        />
      </Group>
      <Group label="Outline" onLaunch={() => api.open("outlineSettings")}>
        <BigDrop
          title="Group"
          label="Group"
          icon={icon.group}
          items={() => [
            { label: "Group...", onPick: () => grouping(true) },
            {
              label: "Auto Outline",
              onPick: () => {
                const outlined = autoOutline(sheet);
                if (outlined) run((s) => change(s, () => outlined));
                else api.tell("Cannot create an outline.");
              },
            },
          ]}
        />
        <BigDrop
          title="Ungroup"
          label="Ungroup"
          icon={icon.ungroup}
          items={() => [
            { label: "Ungroup...", onPick: () => grouping(false) },
            { label: "Clear Outline", onPick: () => run((s) => change(s, clearOutline)) },
          ]}
        />
        <BigButton title="Subtotal" label="Subtotal" icon={icon.subtotal} onClick={() => api.open("subtotal")} />
        <div className="ss-rows">
          <button type="button" className="ss-rb ss-rb--wide" title="Show Detail" onClick={() => detail(true)}>
            {icon.showDetail}
            <span>Show Detail</span>
          </button>
          <button type="button" className="ss-rb ss-rb--wide" title="Hide Detail" onClick={() => detail(false)}>
            {icon.hideDetail}
            <span>Hide Detail</span>
          </button>
        </div>
      </Group>
    </>
  );

  const check = (label: string, title: string, key: Toggle) => (
    <label className="ss-rb ss-rb--check" title={title}>
      <input
        type="checkbox"
        checked={view[key]}
        onChange={(event) => show({ [key]: event.currentTarget.checked })}
      />
      {label}
    </label>
  );
  const at = activeCell(session);
  const viewTab = (
    <>
      <Group label="Show/Hide">
        <div className="ss-rows">
          <div className="ss-row">{check("Row Header", "Show or hide the row headers", "rowHeaders")}</div>
          <div className="ss-row">{check("Column Header", "Show or hide the column headers", "colHeaders")}</div>
        </div>
        <div className="ss-rows">
          <div className="ss-row">
            {check("Vertical Gridline", "Show or hide the vertical gridlines", "verticalLines")}
          </div>
          <div className="ss-row">
            {check("Horizontal Gridline", "Show or hide the horizontal gridlines", "horizontalLines")}
          </div>
        </div>
        <div className="ss-rows">
          <div className="ss-row">{check("TabStrip", "Show or hide the sheet tabs", "tabStrip")}</div>
          <div className="ss-row">{check("NewTab", "Show or hide the new sheet button", "newTab")}</div>
        </div>
      </Group>
      <Group label="Zoom">
        <BigButton title="Zoom" label="Zoom" icon={icon.zoom} onClick={() => api.open("zoom")} />
        <BigButton title="100%" label="100%" icon={icon.zoomFull} onClick={() => show({ zoom: 1 })} />
        <BigButton
          title="Zoom to Selection"
          label="Zoom to Selection"
          icon={icon.zoomSelection}
          onClick={() => run(zoomToSelection)}
        />
      </Group>
      <Group label="Viewport">
        <BigDrop
          title="Freeze Panes"
          label="Freeze Panes"
          icon={icon.freeze}
          items={() => [
            {
              label: "Freeze Panes",
              disabled: at.row === 0 && at.col === 0,
              onPick: () => freeze(at.row, at.col),
            },
            { label: "Freeze Top Row", onPick: () => freeze(1, 0) },
            { label: "Freeze First Column", onPick: () => freeze(0, 1) },
            { label: "Freeze Bottom Row", onPick: () => freezeEnd({ frozenEndRows: 1 }) },
            { label: "Freeze Last Column", onPick: () => freezeEnd({ frozenEndCols: 1 }) },
          ]}
        />
        <BigButton
          title="Unfreeze Panes"
          label="Unfreeze Panes"
          icon={icon.unfreeze}
          onClick={() =>
            run((s) => {
              const was = activeSheet(s);
              const view = scrollOf(s);
              const next = change(s, (current) => ({ ...current, frozenRows: 0, frozenCols: 0, frozenEndRows: 0, frozenEndCols: 0 }));
              // Lines that were held at the top or left stay in view once they are let go.
              return next === s ? s : scrollTo(next, view.row <= was.frozenRows ? 0 : view.row, view.col <= was.frozenCols ? 0 : view.col);
            })
          }
        />
      </Group>
      <Group label="Pane">
        <BigButton
          title="Selection Pane"
          label="Selection Pane"
          icon={icon.selectionPane}
          pressed={view.selectionPane}
          onClick={() => show({ selectionPane: !view.selectionPane })}
        />
      </Group>
    </>
  );

  const bodies: Record<Tab, ReactNode> = {
    Home: home,
    Insert: insert,
    Formulas: formulas,
    Data: data,
    View: viewTab,
    [TABLE_TAB]: table ? <TableDesign api={api} table={table} /> : null,
  };

  return (
    <div
      className={`ss-ribbon${collapsed ? " ss-ribbon--collapsed" : ""}`}
      onMouseDown={(event) => {
        // Using the ribbon must not take the keyboard away from the cells.
        if (!(event.target as HTMLElement).closest("input")) event.preventDefault();
      }}
    >
      <div className="ss-ribbon__tabs" role="tablist" aria-label="Ribbon">
        {([...TABS, ...(table ? [TABLE_TAB] : [])] as Tab[]).map((each) => (
          <button
            key={each}
            type="button"
            role="tab"
            aria-selected={each === tab && !collapsed}
            className={`ss-ribbon__tab${each === tab && !collapsed ? " ss-ribbon__tab--on" : ""}${each === TABLE_TAB ? " ss-ribbon__tab--extra" : ""}`}
            onClick={() => {
              setTab(each);
              setCollapsed(false);
            }}
          >
            {each}
          </button>
        ))}
        {collapsed && (
          <button
            type="button"
            className="ss-ribbon__fold"
            aria-label="Show the ribbon"
            title="Show the ribbon"
            onClick={() => setCollapsed(false)}
          >
            {icon.chevronDown}
          </button>
        )}
      </div>
      {!collapsed && (
        <div className="ss-ribbon__body" role="tabpanel" aria-label={tab}>
          <div ref={strip} className="ss-ribbon__strip" onScroll={measure}>
            {bodies[tab]}
          </div>
          {more.left && (
            <button
              type="button"
              className="ss-ribbon__slide ss-ribbon__slide--left"
              aria-label="Earlier commands"
              onClick={() => slide(-260)}
            >
              {icon.chevronLeft}
            </button>
          )}
          {more.right && (
            <button
              type="button"
              className="ss-ribbon__slide ss-ribbon__slide--right"
              aria-label="More commands"
              onClick={() => slide(260)}
            >
              {icon.chevronRight}
            </button>
          )}
          <button
            type="button"
            className="ss-ribbon__fold"
            aria-label="Hide the ribbon"
            title="Hide the ribbon"
            onClick={() => setCollapsed(true)}
          >
            {icon.chevronUp}
          </button>
        </div>
      )}
    </div>
  );
}

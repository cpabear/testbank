import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

import { FORMATS } from "../engine/format";
import { CATEGORIES, FUNCTIONS, FUNCTION_NAMES } from "../engine/functions";
import type { Category } from "../engine/functions";
import {
  activeCell,
  activeSheet,
  change,
  deleteSheet,
  insertSheet,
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
  formatAsTable,
  formatLabel,
  hide,
  insertLines,
  isMerged,
  merge,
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
} from "./commands";
import type { Command } from "./commands";
import { zoomToSelection } from "./dialogs";
import { borderIcon, icon, libraryIcon } from "./icons";
import { FONT_NAMES, FONT_SIZES, fontStack } from "./measure";
import { Menu } from "./Menu";
import type { MenuItem, MenuPlace } from "./Menu";

const TABS = ["HOME", "INSERT", "FORMULAS", "DATA", "VIEW"] as const;
type Tab = (typeof TABS)[number];

// ---- Building blocks ----------------------------------------------------

interface DropProps {
  title: string;
  className: string;
  items: () => MenuItem[];
  children: ReactNode;
  menuClass?: string;
  maxHeight?: number;
}

/** A button that opens a menu under itself. */
function Drop(props: DropProps) {
  const [place, setPlace] = useState<MenuPlace | null>(null);
  const button = useRef<HTMLButtonElement>(null);
  // A press on the button while its menu is open closes the menu first; that
  // same press must not then open it again.
  const pressedAt = useRef(-1);
  const closedAt = useRef(-1000);
  return (
    <>
      <button
        ref={button}
        type="button"
        title={props.title}
        aria-label={props.title}
        aria-haspopup="menu"
        aria-expanded={place !== null}
        className={`${props.className}${place ? " ss-rb--open" : ""}`}
        onPointerDown={() => {
          pressedAt.current = performance.now();
        }}
        onClick={() => {
          if (Math.abs(pressedAt.current - closedAt.current) < 30) return;
          const box = button.current!.getBoundingClientRect();
          setPlace({ x: box.left, y: box.bottom, flipY: box.top });
        }}
      >
        {props.children}
      </button>
      {place && (
        <Menu
          items={props.items()}
          place={place}
          label={props.title}
          className={props.menuClass}
          maxHeight={props.maxHeight}
          onClose={() => {
            closedAt.current = performance.now();
            setPlace(null);
          }}
        />
      )}
    </>
  );
}

const caret = <span className="ss-rb__caret" aria-hidden="true" />;

interface IconButtonProps {
  title: string;
  pressed?: boolean;
  onClick: () => void;
  children: ReactNode;
}

function IconButton(props: IconButtonProps) {
  return (
    <button
      type="button"
      title={props.title}
      aria-label={props.title}
      aria-pressed={props.pressed}
      className={`ss-rb ss-rb--icon${props.pressed ? " ss-rb--on" : ""}`}
      onClick={props.onClick}
    >
      {props.children}
    </button>
  );
}

interface BigProps {
  title: string;
  label: string;
  icon: ReactNode;
}

function BigButton(props: BigProps & { pressed?: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      title={props.title}
      aria-pressed={props.pressed}
      className={`ss-rb ss-rb--big${props.pressed ? " ss-rb--on" : ""}`}
      onClick={props.onClick}
    >
      {props.icon}
      <span>{props.label}</span>
    </button>
  );
}

function BigDrop(props: BigProps & { items: () => MenuItem[]; menuClass?: string; maxHeight?: number }) {
  return (
    <Drop
      title={props.title}
      className="ss-rb ss-rb--big"
      items={props.items}
      menuClass={props.menuClass}
      maxHeight={props.maxHeight}
    >
      {props.icon}
      <span>{props.label}</span>
      {caret}
    </Drop>
  );
}

function Group({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="ss-group" role="group" aria-label={label}>
      <div className="ss-group__body">{children}</div>
      <div className="ss-group__label">{label}</div>
    </div>
  );
}

// ---- Colors -------------------------------------------------------------

const THEME = [
  "#ffffff",
  "#000000",
  "#e7e6e6",
  "#44546a",
  "#5b9bd5",
  "#ed7d31",
  "#a5a5a5",
  "#ffc000",
  "#4472c4",
  "#70ad47",
];
const STANDARD = [
  "#c00000",
  "#ff0000",
  "#ffc000",
  "#ffff00",
  "#92d050",
  "#00b050",
  "#00b0f0",
  "#0070c0",
  "#002060",
  "#7030a0",
];

function mix(color: string, toward: number, amount: number): string {
  const channel = (at: number) => {
    const value = parseInt(color.slice(at, at + 2), 16);
    return Math.round(value + (toward - value) * amount)
      .toString(16)
      .padStart(2, "0");
  };
  return `#${channel(1)}${channel(3)}${channel(5)}`;
}

/** Five tints and shades of a theme color, lightest first. */
function shades(color: string): string[] {
  if (color === "#ffffff") return [0.05, 0.15, 0.25, 0.35, 0.5].map((by) => mix(color, 0, by));
  if (color === "#000000") return [0.5, 0.35, 0.25, 0.15, 0.05].map((by) => mix(color, 255, by));
  return [
    mix(color, 255, 0.8),
    mix(color, 255, 0.6),
    mix(color, 255, 0.4),
    mix(color, 0, 0.25),
    mix(color, 0, 0.5),
  ];
}

function Palette(props: { none: string; onPick: (color: string | undefined) => void }) {
  const swatch = (color: string, key: string) => (
    <button
      key={key}
      type="button"
      className="ss-swatch"
      title={color}
      aria-label={color}
      style={{ background: color }}
      onClick={() => props.onPick(color)}
    />
  );
  return (
    <div className="ss-palette">
      <div className="ss-menu__heading">Theme Colors</div>
      <div className="ss-palette__row ss-palette__row--apart">
        {THEME.map((color) => swatch(color, color))}
      </div>
      {[0, 1, 2, 3, 4].map((row) => (
        <div key={row} className="ss-palette__row">
          {THEME.map((color) => swatch(shades(color)[row], color))}
        </div>
      ))}
      <div className="ss-menu__heading">Standard Colors</div>
      <div className="ss-palette__row ss-palette__row--apart">
        {STANDARD.map((color) => swatch(color, color))}
      </div>
      <button type="button" className="ss-menu__item ss-palette__none" onClick={() => props.onPick(undefined)}>
        <span className="ss-menu__icon">
          <i className="ss-swatch ss-swatch--none" />
        </span>
        {props.none}
      </button>
    </div>
  );
}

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
    group: "Data and Model",
    styles: [
      { name: "Calculation", style: { fill: "#f2f2f2", color: "#fa7d00", bold: true, ...boxed("#7f7f7f") } },
      { name: "Check Cell", style: { fill: "#a5a5a5", color: "#ffffff", bold: true, ...boxed("#3f3f3f") } },
      { name: "Explanatory Text", style: { color: "#7f7f7f", italic: true } },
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

const LIBRARY: { label: string; mark: string; category: Category }[] = [
  { label: "Financial", mark: "$", category: "Financial" },
  { label: "Logical", mark: "?", category: "Logical" },
  { label: "Text", mark: "A", category: "Text" },
  { label: "Date & Time", mark: "31", category: "Date and Time" },
  { label: "Lookup & Reference", mark: "↗", category: "Lookup and Reference" },
  { label: "Math & Trig", mark: "π", category: "Math and Trigonometry" },
];

const SUMS = [
  ["Sum", "SUM"],
  ["Average", "AVERAGE"],
  ["Count Numbers", "COUNT"],
  ["Max", "MAX"],
  ["Min", "MIN"],
] as const;

type Toggle = Exclude<keyof ViewOptions, "zoom">;

export function Ribbon({ api }: { api: SheetApi }) {
  const { session, calc, run } = api;
  const [tab, setTab] = useState<Tab>("HOME");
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
    else run(() => result.session);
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
  const palette = (none: string, pick: (color: string | undefined) => CellStyle) => (): MenuItem[] => [
    {
      kind: "custom",
      render: (close) => (
        <Palette
          none={none}
          onPick={(color) => {
            close();
            run(patchStyle(pick(color)));
          }}
        />
      ),
    },
  ];

  const home = (
    <>
      <Group label="Fonts">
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
              <span className="ss-glyph ss-glyph--grow">
                A<i>▲</i>
              </span>
            </IconButton>
            <IconButton title="Decrease Font Size" onClick={() => run(stepFontSize(-1))}>
              <span className="ss-glyph ss-glyph--shrink">
                A<i>▼</i>
              </span>
            </IconButton>
          </div>
          <div className="ss-row ss-row--apart">
            <IconButton title="Bold" pressed={!!style.bold} onClick={() => run(toggleStyle("bold"))}>
              <span className="ss-glyph ss-glyph--bold">B</span>
            </IconButton>
            <IconButton title="Italic" pressed={!!style.italic} onClick={() => run(toggleStyle("italic"))}>
              <span className="ss-glyph ss-glyph--italic">I</span>
            </IconButton>
            <IconButton
              title="Underline"
              pressed={style.underline === "single"}
              onClick={() => run(toggleUnderline("single"))}
            >
              <span className="ss-glyph ss-glyph--underline">U</span>
            </IconButton>
            <IconButton
              title="Double Underline"
              pressed={style.underline === "double"}
              onClick={() => run(toggleUnderline("double"))}
            >
              <span className="ss-glyph ss-glyph--double">D</span>
            </IconButton>
            <i className="ss-rule" />
            <Drop
              title="Border"
              className="ss-rb ss-rb--split"
              items={() =>
                BORDER_MENU.map((entry) =>
                  entry === null
                    ? { kind: "separator" }
                    : { label: entry.label, icon: entry.icon, onPick: () => run(borders(entry.kind)) },
                )
              }
            >
              {icon.borders}
              {caret}
            </Drop>
            <i className="ss-rule" />
            <Drop
              title="Background Color"
              className="ss-rb ss-rb--icon"
              menuClass="ss-menu--plain"
              items={palette("No Color", (color) => ({ fill: color }))}
            >
              <span className="ss-inked" style={{ borderColor: style.fill ?? "#ffffff" }}>
                {icon.bucket}
              </span>
            </Drop>
            <Drop
              title="Font Color"
              className="ss-rb ss-rb--icon"
              menuClass="ss-menu--plain"
              items={palette("Automatic", (color) => ({ color }))}
            >
              <span className="ss-inked ss-glyph ss-glyph--color" style={{ borderColor: style.color ?? "#000000" }}>
                A
              </span>
            </Drop>
          </div>
        </div>
      </Group>

      <Group label="Alignment">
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

      <Group label="Numbers">
        <div className="ss-rows">
          <div className="ss-row">
            <Drop
              title="Number Format"
              className="ss-rb ss-combo ss-combo--format"
              items={() =>
                NUMBER_FORMATS.map((each) => ({
                  label: each.label,
                  checked: formatLabel(style.format) === each.label,
                  onPick: () => run(setFormat(each.code)),
                }))
              }
            >
              <span>{formatLabel(style.format)}</span>
              {caret}
            </Drop>
          </div>
          <div className="ss-row ss-row--apart">
            <IconButton title="Percent Style" onClick={() => run(setFormat(FORMATS.percentWhole))}>
              <span className="ss-glyph ss-glyph--percent">%</span>
            </IconButton>
            <IconButton title="Comma Style" onClick={() => run(setFormat(FORMATS.comma))}>
              <span className="ss-glyph ss-glyph--comma">,</span>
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
          ]}
        />
      </Group>
    </>
  );

  const insert = (
    <Group label="Tables">
      <BigButton title="Format as Table" label="Table" icon={icon.table} onClick={() => run(formatAsTable)} />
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
          icon={libraryIcon("Σ", true)}
          items={() => SUMS.map(([label, name]) => ({ label, onPick: () => sum(name) }))}
        />
        {LIBRARY.map((shelf) => (
          <BigDrop
            key={shelf.label}
            title={shelf.label}
            label={shelf.label}
            icon={libraryIcon(shelf.mark)}
            maxHeight={330}
            items={() => functionItems(shelf.category)}
          />
        ))}
        <BigDrop
          title="More Functions"
          label="More Functions"
          icon={libraryIcon("…")}
          items={() =>
            CATEGORIES.filter((category) => !LIBRARY.some((shelf) => shelf.category === category)).map(
              (category) => ({ label: category, submenu: functionItems(category) }),
            )
          }
        />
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
      </Group>
      <Group label="Data Tools">
        <BigButton
          title="Remove Duplicates"
          label="Remove Duplicates"
          icon={icon.duplicates}
          onClick={() => {
            const result = dropDuplicates(session, calc);
            run(() => result.session);
            const rows = result.removed === 1 ? "row was" : "rows were";
            api.tell(
              result.removed === 0
                ? "No duplicate rows were found."
                : `${result.removed} duplicate ${rows} removed; ${result.kept} unique rows remain.`,
            );
          }}
        />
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
            {
              label: "Unfreeze Panes",
              disabled: sheet.frozenRows === 0 && sheet.frozenCols === 0,
              onPick: () => freeze(0, 0),
            },
          ]}
        />
      </Group>
    </>
  );

  const bodies: Record<Tab, ReactNode> = {
    HOME: home,
    INSERT: insert,
    FORMULAS: formulas,
    DATA: data,
    VIEW: viewTab,
  };

  return (
    <div
      className={`ss-ribbon${collapsed ? " ss-ribbon--collapsed" : ""}`}
      onMouseDown={(event) => {
        // Using the ribbon must not take the keyboard away from the cells.
        event.preventDefault();
      }}
    >
      <div className="ss-ribbon__tabs" role="tablist" aria-label="Ribbon">
        {TABS.map((each) => (
          <button
            key={each}
            type="button"
            role="tab"
            aria-selected={each === tab && !collapsed}
            className={`ss-ribbon__tab${each === tab && !collapsed ? " ss-ribbon__tab--on" : ""}`}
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

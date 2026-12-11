import { useState } from "react";
import type { FormEvent, ReactNode } from "react";

import { isSingleCell } from "../engine/address";
import { formatValue } from "../engine/format";
import { activeCell, activeSheet, change, selectedRange } from "../engine/session";
import { DEFAULT_FONT, DEFAULT_FONT_SIZE, mergeAt, mergeRange, setEdges, unmergeRange, updateStyles } from "../engine/workbook";
import type { Border, BorderStyle, CellStyle, EdgeName, LabelPlace, PatternKind } from "../engine/workbook";
import type { SheetApi } from "./api";
import { Buttons, Dialog } from "./dialogs";
import { looksOf } from "./looks";
import { FONT_NAMES, FONT_SIZES, fontStack } from "./measure";
import {
  ABOUT,
  CUSTOM_CODES,
  DATE_CODES,
  FRACTIONS,
  NUMBER_CATEGORIES,
  SAMPLE_SERIAL,
  SPECIALS,
  SYMBOLS,
  TIME_CODES,
  accountingCode,
  categoryOf,
  decimalsOf,
  negativeOf,
  numberCode,
  percentCode,
  scientificCode,
  signOf,
} from "./numberformats";
import type { NumberCategory } from "./numberformats";
import { PATTERNS, fillCss } from "./paint";
import { ColorField } from "./Palette";

export const FORMAT_TABS = ["Number", "Alignment", "Font", "Border", "Fill", "Padding", "Protection"] as const;
export type FormatTab = (typeof FORMAT_TABS)[number];

const LINES: { style: BorderStyle | null; label: string }[] = [
  { style: null, label: "None" },
  { style: "thin", label: "Thin" },
  { style: "dotted", label: "Dotted" },
  { style: "dashed", label: "Dashed" },
  { style: "medium", label: "Medium" },
  { style: "thick", label: "Thick" },
  { style: "double", label: "Double" },
];

const EDGES: { name: EdgeName; label: string; line: [number, number, number, number] }[] = [
  { name: "top", label: "Top border", line: [2, 2, 14, 2] },
  { name: "across", label: "Inside horizontal border", line: [2, 8, 14, 8] },
  { name: "bottom", label: "Bottom border", line: [2, 14, 14, 14] },
  { name: "diagonalUp", label: "Diagonal up border", line: [2, 14, 14, 2] },
  { name: "left", label: "Left border", line: [2, 2, 2, 14] },
  { name: "upright", label: "Inside vertical border", line: [8, 2, 8, 14] },
  { name: "right", label: "Right border", line: [14, 2, 14, 14] },
  { name: "diagonalDown", label: "Diagonal down border", line: [2, 2, 14, 14] },
];

const LABEL_PLACES: { place: LabelPlace; label: string }[] = [
  { place: "tl", label: "Top Left" },
  { place: "tc", label: "Top Center" },
  { place: "tr", label: "Top Right" },
  { place: "bl", label: "Bottom Left" },
  { place: "bc", label: "Bottom Center" },
  { place: "br", label: "Bottom Right" },
];

/** How a border line is stroked in the dialog's little drawings. */
function stroke(border: Border): { stroke: string; strokeWidth: number; strokeDasharray?: string } {
  const width = border.style === "medium" ? 2 : border.style === "thick" || border.style === "double" ? 3 : 1;
  const dashes = border.style === "dashed" ? "4 2" : border.style === "dotted" ? "1 2" : undefined;
  return { stroke: border.color, strokeWidth: width, strokeDasharray: dashes };
}

function Spinner(props: { label: string; value: number; min: number; max: number; onChange: (value: number) => void }) {
  return (
    <input
      type="number"
      aria-label={props.label}
      className="ss-form__number"
      min={props.min}
      max={props.max}
      value={props.value}
      onChange={(event) => {
        const next = Math.round(Number(event.target.value));
        if (Number.isFinite(next)) props.onChange(Math.max(props.min, Math.min(props.max, next)));
      }}
    />
  );
}

function ListBox<T extends string | number>(props: {
  label: string;
  value: T;
  options: { value: T; label: string; color?: string }[];
  onPick: (value: T) => void;
  rows?: number;
  first?: boolean;
}) {
  return (
    <select
      aria-label={props.label}
      className="ss-fc__list"
      size={props.rows ?? 8}
      data-first={props.first || undefined}
      value={String(props.value)}
      onChange={(event) => {
        const picked = props.options.find((each) => String(each.value) === event.target.value);
        if (picked) props.onPick(picked.value);
      }}
    >
      {props.options.map((each) => (
        <option key={String(each.value)} value={String(each.value)} style={{ color: each.color }}>
          {each.label}
        </option>
      ))}
    </select>
  );
}

/** Format Cells: everything about how the selected cells look, on seven tabs. */
export function FormatCellsDialog({ api, arg }: { api: SheetApi; arg?: FormatTab }) {
  const { session, calc } = api;
  const sheet = activeSheet(session);
  const range = selectedRange(session);
  const at = activeCell(session);
  const [tab, setTab] = useState<FormatTab>(arg ?? "Number");
  const [draft, setDraft] = useState<CellStyle>(() => ({ ...looksOf(sheet).style(at.row, at.col) }));
  const [touched, setTouched] = useState<Set<keyof CellStyle>>(() => new Set());
  const set = (patch: CellStyle) => {
    setDraft((now) => ({ ...now, ...patch }));
    setTouched((now) => new Set([...now, ...(Object.keys(patch) as (keyof CellStyle)[])]));
  };

  // ---- Number -------------------------------------------------------------
  const [category, setCategory] = useState<NumberCategory>(() => categoryOf(draft.format));
  const [decimals, setDecimals] = useState(() => (draft.format ? decimalsOf(draft.format) : 2));
  const [grouped, setGrouped] = useState(() => (draft.format ?? "").includes("#,##0"));
  const [negative, setNegative] = useState(() => negativeOf(draft.format));
  const [sign, setSign] = useState(() => signOf(draft.format) || "$");
  const value = calc.value(session.active, at.row, at.col);
  const sample = formatValue(value, draft.format)?.text ?? "";
  const pickNumber = (next: { category?: NumberCategory; decimals?: number; grouped?: boolean; negative?: number; sign?: string }) => {
    const kind = next.category ?? category;
    const places = next.decimals ?? decimals;
    const group = next.grouped ?? grouped;
    const loss = next.negative ?? negative;
    const money = next.sign ?? sign;
    setCategory(kind);
    setDecimals(places);
    setGrouped(group);
    setNegative(loss);
    setSign(money);
    const code: Record<NumberCategory, string | undefined> = {
      General: undefined,
      Number: numberCode(places, group, loss),
      Currency: numberCode(places, true, loss, money),
      Accounting: accountingCode(places, money),
      Date: next.category ? DATE_CODES[0] : draft.format,
      Time: next.category ? TIME_CODES[0] : draft.format,
      Percentage: percentCode(places),
      Fraction: next.category ? FRACTIONS[0].code : draft.format,
      Scientific: scientificCode(places),
      Text: "@",
      Special: next.category ? SPECIALS[0].code : draft.format,
      Custom: draft.format,
    };
    set({ format: code[kind] });
  };
  const places = (
    <label>
      <span>Decimal places:</span>
      <Spinner label="Decimal places" value={decimals} min={0} max={30} onChange={(next) => pickNumber({ decimals: next })} />
    </label>
  );
  const symbols = (
    <label>
      <span>Symbol:</span>
      <select aria-label="Symbol" value={sign} onChange={(event) => pickNumber({ sign: event.target.value })}>
        {SYMBOLS.map((each) => (
          <option key={each.label} value={each.sign}>
            {each.label}
          </option>
        ))}
      </select>
    </label>
  );
  const losses = (money: string) => (
    <>
      <p className="ss-fc__caption">Negative numbers:</p>
      <ListBox
        label="Negative numbers"
        rows={4}
        value={negative}
        onPick={(next) => pickNumber({ negative: next })}
        options={[0, 1, 2, 3].map((index) => ({
          value: index,
          label: formatValue(-1234.1, numberCode(decimals, category === "Currency" || grouped, index, money))?.text.trim() ?? "",
          color: index % 2 === 1 ? "#ff0000" : undefined,
        }))}
      />
    </>
  );
  const typeList = (codes: { code: string; label: string }[]) => (
    <>
      <p className="ss-fc__caption">Type:</p>
      <ListBox
        label="Type"
        rows={7}
        value={draft.format ?? ""}
        onPick={(code) => set({ format: code })}
        options={codes.map((each) => ({ value: each.code, label: each.label }))}
      />
    </>
  );
  const spelled = (codes: string[]) => codes.map((code) => ({ code, label: formatValue(SAMPLE_SERIAL, code)?.text ?? code }));
  const numberTab = (
    <div className="ss-fc__number">
      <div className="ss-fc__categories">
        <p className="ss-fc__caption">Category:</p>
        <ListBox
          label="Category"
          rows={12}
          first
          value={category}
          onPick={(next) => pickNumber({ category: next })}
          options={NUMBER_CATEGORIES.map((each) => ({ value: each, label: each }))}
        />
      </div>
      <div className="ss-fc__options">
        <p className="ss-fc__caption">Sample</p>
        <div className="ss-fc__sample">{sample}</div>
        {category === "Number" && (
          <>
            {places}
            <label className="ss-check">
              <input type="checkbox" checked={grouped} onChange={(event) => pickNumber({ grouped: event.target.checked })} />
              Use 1000 Separator (,)
            </label>
            {losses("")}
          </>
        )}
        {category === "Currency" && (
          <>
            {places}
            {symbols}
            {losses(sign)}
          </>
        )}
        {category === "Accounting" && (
          <>
            {places}
            {symbols}
          </>
        )}
        {(category === "Percentage" || category === "Scientific") && places}
        {category === "Date" && typeList(spelled(DATE_CODES))}
        {category === "Time" && typeList(spelled(TIME_CODES))}
        {category === "Fraction" && typeList(FRACTIONS)}
        {category === "Special" && typeList(SPECIALS)}
        {category === "Custom" && (
          <>
            <p className="ss-fc__caption">Type:</p>
            <input aria-label="Format code" value={draft.format ?? "General"} onChange={(event) => set({ format: event.target.value || undefined })} />
            <ListBox
              label="Format codes"
              rows={6}
              value={draft.format ?? "General"}
              onPick={(code) => set({ format: code === "General" ? undefined : code })}
              options={CUSTOM_CODES.map((code) => ({ value: code, label: code }))}
            />
          </>
        )}
        <p className="ss-form__note">{ABOUT[category]}</p>
      </div>
    </div>
  );

  // ---- Alignment ----------------------------------------------------------
  const merged = mergeAt(sheet, at.row, at.col) !== undefined;
  const [merge, setMerge] = useState<boolean | null>(null);
  const degrees = draft.rotation ?? 0;
  const turn = (next: number) => set({ rotation: Math.max(-90, Math.min(90, Math.round(next))), stacked: undefined });
  const hand = (degrees * Math.PI) / 180;
  const alignmentTab = (
    <div className="ss-fc__columns">
      <div className="ss-fc__grow">
        <fieldset>
          <legend>Text alignment</legend>
          <label>
            <span>Horizontal:</span>
            <select
              aria-label="Horizontal"
              data-first
              value={draft.align ?? "general"}
              onChange={(event) => set({ align: event.target.value === "general" ? undefined : (event.target.value as CellStyle["align"]) })}
            >
              <option value="general">General</option>
              <option value="left">Left (Indent)</option>
              <option value="center">Center</option>
              <option value="right">Right (Indent)</option>
            </select>
          </label>
          <label>
            <span>Vertical:</span>
            <select aria-label="Vertical" value={draft.valign ?? "top"} onChange={(event) => set({ valign: event.target.value as CellStyle["valign"] })}>
              <option value="top">Top</option>
              <option value="middle">Center</option>
              <option value="bottom">Bottom</option>
            </select>
          </label>
          <label>
            <span>Indent:</span>
            <Spinner label="Indent" value={draft.indent ?? 0} min={0} max={15} onChange={(next) => set({ indent: next })} />
          </label>
        </fieldset>
        <fieldset>
          <legend>Text control</legend>
          <label className="ss-check">
            <input type="checkbox" checked={!!draft.wrap} onChange={(event) => set({ wrap: event.target.checked })} />
            Wrap text
          </label>
          <label className="ss-check">
            <input type="checkbox" checked={!!draft.shrink} onChange={(event) => set({ shrink: event.target.checked })} />
            Shrink to fit
          </label>
          <label className="ss-check">
            <input type="checkbox" checked={merge ?? merged} disabled={isSingleCell(range)} onChange={(event) => setMerge(event.target.checked)} />
            Merge cells
          </label>
          <label className="ss-check">
            <input type="checkbox" checked={!!draft.ellipsis} onChange={(event) => set({ ellipsis: event.target.checked })} />
            Show Ellipsis
          </label>
        </fieldset>
      </div>
      <fieldset className="ss-fc__orientation">
        <legend>Orientation</legend>
        <div className="ss-fc__dials">
          <button
            type="button"
            className={`ss-fc__stack${draft.stacked ? " ss-fc__stack--on" : ""}`}
            aria-pressed={!!draft.stacked}
            title="Vertical text"
            onClick={() => set({ stacked: !draft.stacked, rotation: undefined })}
          >
            T<br />e<br />x<br />t
          </button>
          <svg
            className="ss-fc__dial"
            viewBox="0 0 90 160"
            role="img"
            aria-label="Text angle"
            onPointerDown={(event) => {
              const box = event.currentTarget.getBoundingClientRect();
              const x = ((event.clientX - box.left) / box.width) * 90 - 10;
              const y = 80 - ((event.clientY - box.top) / box.height) * 160;
              turn((Math.atan2(y, Math.max(x, 0.01)) * 180) / Math.PI);
            }}
          >
            <path d="M10 10a70 70 0 0 1 0 140" fill="none" stroke="#bdbdbd" />
            {[-90, -45, 0, 45, 90].map((mark) => {
              const angle = (mark * Math.PI) / 180;
              return <circle key={mark} cx={10 + 70 * Math.cos(angle)} cy={80 - 70 * Math.sin(angle)} r={2.2} fill="#666" />;
            })}
            <line x1={10} y1={80} x2={10 + 62 * Math.cos(hand)} y2={80 - 62 * Math.sin(hand)} stroke="#217346" strokeWidth={1.5} />
            <text x={0} y={0} fontSize={11} transform={`translate(${10 + 20 * Math.cos(hand)} ${80 - 20 * Math.sin(hand)}) rotate(${-degrees})`} dy={-3}>
              Text
            </text>
          </svg>
        </div>
        <label>
          <Spinner label="Degrees" value={degrees} min={-90} max={90} onChange={turn} />
          <span>Degrees</span>
        </label>
      </fieldset>
    </div>
  );

  // ---- Font ---------------------------------------------------------------
  const face = draft.bold ? (draft.italic ? "Bold Italic" : "Bold") : draft.italic ? "Italic" : "Normal";
  const fontTab = (
    <>
      <div className="ss-fc__columns">
        <div className="ss-fc__grow">
          <p className="ss-fc__caption">Font:</p>
          <ListBox
            label="Font"
            first
            rows={7}
            value={draft.font ?? DEFAULT_FONT}
            onPick={(name) => set({ font: name === DEFAULT_FONT ? undefined : name })}
            options={FONT_NAMES.map((name) => ({ value: name, label: name }))}
          />
        </div>
        <div>
          <p className="ss-fc__caption">Font style:</p>
          <ListBox
            label="Font style"
            rows={7}
            value={face}
            onPick={(next) => set({ bold: next.includes("Bold"), italic: next.includes("Italic") })}
            options={["Normal", "Italic", "Bold", "Bold Italic"].map((each) => ({ value: each, label: each }))}
          />
        </div>
        <div>
          <p className="ss-fc__caption">Size:</p>
          <ListBox
            label="Size"
            rows={7}
            value={draft.size ?? DEFAULT_FONT_SIZE}
            onPick={(size) => set({ size: size === DEFAULT_FONT_SIZE ? undefined : size })}
            options={FONT_SIZES.map((size) => ({ value: size, label: String(size) }))}
          />
        </div>
      </div>
      <div className="ss-fc__columns">
        <div className="ss-fc__grow">
          <label>
            <span>Underline:</span>
            <select
              aria-label="Underline"
              value={draft.underline ?? "none"}
              onChange={(event) => set({ underline: event.target.value === "none" ? undefined : (event.target.value as CellStyle["underline"]) })}
            >
              <option value="none">None</option>
              <option value="single">Single</option>
              <option value="double">Double</option>
            </select>
          </label>
          <label>
            <span>Color:</span>
            <ColorField label="Font color" value={draft.color} none="Automatic" onPick={(color) => set({ color })} />
          </label>
          <fieldset>
            <legend>Effects</legend>
            <label className="ss-check">
              <input type="checkbox" checked={!!draft.strike} onChange={(event) => set({ strike: event.target.checked })} />
              Strikethrough
            </label>
          </fieldset>
        </div>
        <fieldset className="ss-fc__grow">
          <legend>Preview</legend>
          <div
            className="ss-fc__preview"
            style={{
              fontFamily: fontStack(draft.font),
              fontSize: Math.min(36, ((draft.size ?? DEFAULT_FONT_SIZE) * 4) / 3),
              fontWeight: draft.bold ? 700 : 400,
              fontStyle: draft.italic ? "italic" : undefined,
              color: draft.color,
              textDecorationLine: [draft.underline && "underline", draft.strike && "line-through"].filter(Boolean).join(" ") || undefined,
              textDecorationStyle: draft.underline === "double" ? "double" : undefined,
            }}
          >
            AaBbCcYyZz
          </div>
        </fieldset>
      </div>
    </>
  );

  // ---- Border -------------------------------------------------------------
  const [line, setLine] = useState<BorderStyle | null>("thin");
  const [ink, setInk] = useState("#000000");
  const [edges, setEdgeMap] = useState<Partial<Record<EdgeName, Border | null>>>({});
  const many = { rows: range.bottom > range.top, cols: range.right > range.left };
  const looks = looksOf(sheet);
  const before: Record<EdgeName, Border | undefined> = {
    top: looks.border(range.top, range.left, "top"),
    bottom: looks.border(range.bottom, range.left, "bottom"),
    left: looks.border(range.top, range.left, "left"),
    right: looks.border(range.top, range.right, "right"),
    across: many.rows ? looks.border(range.top, range.left, "bottom") : undefined,
    upright: many.cols ? looks.border(range.top, range.left, "right") : undefined,
    diagonalUp: looks.style(at.row, at.col).diagonalUp,
    diagonalDown: looks.style(at.row, at.col).diagonalDown,
  };
  const edgeNow = (name: EdgeName): Border | undefined => (edges[name] === undefined ? before[name] : (edges[name] ?? undefined));
  const usable = (name: EdgeName) => (name === "across" ? many.rows : name === "upright" ? many.cols : true);
  const putEdges = (names: EdgeName[], border: Border | null) =>
    setEdgeMap((now) => ({ ...now, ...Object.fromEntries(names.filter(usable).map((name) => [name, border])) }));
  const toggleEdge = (name: EdgeName) => {
    const now = edgeNow(name);
    const same = now && line && now.style === line && now.color === ink;
    putEdges([name], line === null || same ? null : { style: line, color: ink });
  };
  const edgeButton = ({ name, label, line: [x1, y1, x2, y2] }: (typeof EDGES)[number]) => (
    <button key={name} type="button" className={`ss-fc__edge${edgeNow(name) ? " ss-fc__edge--on" : ""}`} title={label} aria-label={label} aria-pressed={!!edgeNow(name)} disabled={!usable(name)} onClick={() => toggleEdge(name)}>
      <svg viewBox="0 0 16 16" aria-hidden="true">
        <rect x={2} y={2} width={12} height={12} fill="none" stroke="#c4c4c4" strokeDasharray="1 1" />
        <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#222" strokeWidth={1.6} />
      </svg>
    </button>
  );
  const drawn = (name: EdgeName, x1: number, y1: number, x2: number, y2: number) => {
    const border = edgeNow(name);
    return border ? <line key={name} x1={x1} y1={y1} x2={x2} y2={y2} {...stroke(border)} /> : null;
  };
  const preset = (label: string, names: EdgeName[], border: Border | null) => (
    <button type="button" className="ss-button ss-button--small" onClick={() => putEdges(names, border)}>
      {label}
    </button>
  );
  const pen: Border | null = line ? { style: line, color: ink } : null;
  const borderTab = (
    <div className="ss-fc__columns">
      <fieldset className="ss-fc__lines">
        <legend>Line</legend>
        <p className="ss-fc__caption">Style:</p>
        <div className="ss-fc__linelist" role="listbox" aria-label="Line style">
          {LINES.map((each) => (
            <button key={each.label} type="button" role="option" aria-selected={line === each.style} aria-label={each.label} className={line === each.style ? "ss-fc__line--on" : undefined} onClick={() => setLine(each.style)}>
              {each.style === null ? (
                "None"
              ) : (
                <svg viewBox="0 0 80 8" aria-hidden="true">
                  {each.style === "double" ? (
                    <>
                      <line x1={2} y1={2.5} x2={78} y2={2.5} stroke="#000" />
                      <line x1={2} y1={5.5} x2={78} y2={5.5} stroke="#000" />
                    </>
                  ) : (
                    <line x1={2} y1={4} x2={78} y2={4} {...stroke({ style: each.style, color: "#000" })} />
                  )}
                </svg>
              )}
            </button>
          ))}
        </div>
        <label>
          <span>Color:</span>
          <ColorField label="Line color" value={ink} none="Automatic" onPick={(color) => setInk(color ?? "#000000")} />
        </label>
      </fieldset>
      <div className="ss-fc__grow">
        <fieldset>
          <legend>Presets</legend>
          <div className="ss-fc__presets">
            {preset("None", ["top", "bottom", "left", "right", "across", "upright", "diagonalUp", "diagonalDown"], null)}
            {preset("Outline", ["top", "bottom", "left", "right"], pen)}
            {preset("Inside", ["across", "upright"], pen)}
          </div>
        </fieldset>
        <fieldset>
          <legend>Border</legend>
          <div className="ss-fc__borderbox">
            <div className="ss-fc__edges">{EDGES.slice(0, 4).map(edgeButton)}</div>
            <svg className="ss-fc__borderview" viewBox="0 0 160 90" role="img" aria-label="Border preview">
              <rect x={0} y={0} width={160} height={90} fill="#fff" />
              <text x={many.cols ? 45 : 80} y={many.rows ? 29 : 49} textAnchor="middle" fontSize={12}>
                Text
              </text>
              {many.cols && (
                <text x={115} y={many.rows ? 29 : 49} textAnchor="middle" fontSize={12}>
                  Text
                </text>
              )}
              {many.rows && (
                <text x={many.cols ? 45 : 80} y={69} textAnchor="middle" fontSize={12}>
                  Text
                </text>
              )}
              {many.rows && many.cols && (
                <text x={115} y={69} textAnchor="middle" fontSize={12}>
                  Text
                </text>
              )}
              {drawn("diagonalUp", 10, 80, 150, 10)}
              {drawn("diagonalDown", 10, 10, 150, 80)}
              {drawn("across", 10, 45, 150, 45)}
              {drawn("upright", 80, 10, 80, 80)}
              {drawn("top", 10, 10, 150, 10)}
              {drawn("bottom", 10, 80, 150, 80)}
              {drawn("left", 10, 10, 10, 80)}
              {drawn("right", 150, 10, 150, 80)}
            </svg>
            <div className="ss-fc__edges">{EDGES.slice(4).map(edgeButton)}</div>
          </div>
        </fieldset>
        <p className="ss-form__note">Pick a line style and color, then press a preset or one of the border buttons to put the line on.</p>
      </div>
    </div>
  );

  // ---- Fill ---------------------------------------------------------------
  const fillTab = (
    <div className="ss-fc__columns">
      <div className="ss-fc__grow">
        <label>
          <span>Background Color:</span>
          <ColorField label="Background color" value={draft.fill} none="No Color" onPick={(color) => set({ fill: color })} />
        </label>
        <fieldset>
          <legend>Fill Effect</legend>
          <label>
            <span>Second color:</span>
            <ColorField
              label="Second color"
              value={draft.gradient?.to}
              none="No Color"
              onPick={(color) => set({ gradient: color ? { to: color, direction: draft.gradient?.direction ?? "horizontal" } : undefined, pattern: undefined })}
            />
          </label>
          <label>
            <span>Shading style:</span>
            <select
              aria-label="Shading style"
              disabled={!draft.gradient}
              value={draft.gradient?.direction ?? "horizontal"}
              onChange={(event) => draft.gradient && set({ gradient: { ...draft.gradient, direction: event.target.value as "horizontal" } })}
            >
              <option value="horizontal">Horizontal</option>
              <option value="vertical">Vertical</option>
              <option value="down">Diagonal down</option>
              <option value="up">Diagonal up</option>
            </select>
          </label>
        </fieldset>
      </div>
      <div className="ss-fc__grow">
        <label>
          <span>Pattern Color:</span>
          <ColorField
            label="Pattern color"
            value={draft.pattern?.color}
            none="Automatic"
            onPick={(color) => set({ pattern: { kind: draft.pattern?.kind ?? "gray25", color: color ?? "#000000" }, gradient: undefined })}
          />
        </label>
        <label>
          <span>Pattern Style:</span>
          <select
            aria-label="Pattern style"
            value={draft.pattern?.kind ?? "none"}
            onChange={(event) =>
              set({
                pattern: event.target.value === "none" ? undefined : { kind: event.target.value as PatternKind, color: draft.pattern?.color ?? "#000000" },
                gradient: undefined,
              })
            }
          >
            <option value="none">None</option>
            {PATTERNS.map((each) => (
              <option key={each.kind} value={each.kind}>
                {each.label}
              </option>
            ))}
          </select>
        </label>
        <fieldset>
          <legend>Sample</legend>
          <div className="ss-fc__preview" style={{ background: fillCss(draft) ?? "#fff" }} />
        </fieldset>
      </div>
    </div>
  );

  // ---- Padding ------------------------------------------------------------
  const padding = draft.padding ?? [0, 0, 0, 0];
  const pad = (index: number, label: string) => (
    <label>
      <span>{label}:</span>
      <Spinner
        label={`Padding ${label.toLowerCase()}`}
        value={padding[index]}
        min={0}
        max={50}
        onChange={(next) => {
          const all = [...padding] as [number, number, number, number];
          all[index] = next;
          set({ padding: all.some((each) => each > 0) ? all : undefined });
        }}
      />
    </label>
  );
  const place = draft.labelAt ?? "tl";
  const paddingTab = (
    <div className="ss-fc__columns">
      <div className="ss-fc__grow">
        <fieldset>
          <legend>Label</legend>
          <label>
            <span>Text:</span>
            <input aria-label="Label text" data-first value={draft.label ?? ""} onChange={(event) => set({ label: event.target.value || undefined })} />
          </label>
          <label>
            <span>Alignment:</span>
            <select aria-label="Label alignment" value={place} onChange={(event) => set({ labelAt: event.target.value as LabelPlace })}>
              {LABEL_PLACES.map((each) => (
                <option key={each.place} value={each.place}>
                  {each.label}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span>Visibility:</span>
            <select aria-label="Label visibility" value={draft.labelShow ?? "auto"} onChange={(event) => set({ labelShow: event.target.value as CellStyle["labelShow"] })}>
              <option value="auto">Auto</option>
              <option value="visible">Visible</option>
              <option value="hidden">Hidden</option>
            </select>
          </label>
          <div className="ss-fc__labelfont">
            <span>Font:</span>
            <button type="button" className={`ss-fc__toggle${draft.labelBold ? " ss-fc__toggle--on" : ""}`} aria-pressed={!!draft.labelBold} aria-label="Bold label" onClick={() => set({ labelBold: !draft.labelBold })}>
              <b>B</b>
            </button>
            <button type="button" className={`ss-fc__toggle${draft.labelItalic ? " ss-fc__toggle--on" : ""}`} aria-pressed={!!draft.labelItalic} aria-label="Italic label" onClick={() => set({ labelItalic: !draft.labelItalic })}>
              <i>I</i>
            </button>
            <ColorField label="Label color" value={draft.labelColor} none="Automatic" onPick={(color) => set({ labelColor: color })} />
          </div>
        </fieldset>
        <fieldset>
          <legend>Padding</legend>
          <div className="ss-fc__pads">
            {pad(0, "Top")}
            {pad(1, "Right")}
            {pad(3, "Left")}
            {pad(2, "Bottom")}
          </div>
        </fieldset>
      </div>
      <fieldset className="ss-fc__grow">
        <legend>Preview</legend>
        <div className="ss-fc__padview" style={{ padding: padding.map((each) => `${each}px`).join(" ") }}>
          {draft.label && draft.labelShow !== "hidden" && (
            <span
              className="ss-fc__padlabel"
              style={{
                [place[0] === "t" ? "top" : "bottom"]: 1,
                left: place[1] === "r" ? undefined : place[1] === "c" ? "50%" : 3,
                right: place[1] === "r" ? 3 : undefined,
                transform: place[1] === "c" ? "translateX(-50%)" : undefined,
                fontWeight: draft.labelBold ? 700 : undefined,
                fontStyle: draft.labelItalic ? "italic" : undefined,
                color: draft.labelColor,
              }}
            >
              {draft.label}
            </span>
          )}
          <span>Content</span>
        </div>
      </fieldset>
    </div>
  );

  // ---- Protection ---------------------------------------------------------
  const protectionTab = (
    <>
      <label className="ss-check">
        <input type="checkbox" data-first checked={!draft.unlocked} onChange={(event) => set({ unlocked: !event.target.checked })} />
        Locked
      </label>
      <p className="ss-form__note">
        Locking cells does nothing until the sheet is protected. To protect it, open Format on the Home tab and choose
        Protect Sheet.
      </p>
    </>
  );

  const bodies: Record<FormatTab, ReactNode> = {
    Number: numberTab,
    Alignment: alignmentTab,
    Font: fontTab,
    Border: borderTab,
    Fill: fillTab,
    Padding: paddingTab,
    Protection: protectionTab,
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const patch: CellStyle = {};
    for (const key of touched) Object.assign(patch, { [key]: draft[key] });
    api.close();
    if (touched.size === 0 && Object.keys(edges).length === 0 && merge === null) return;
    api.run((now) =>
      change(now, (current) => {
        const target = selectedRange(now);
        let next = touched.size > 0 ? updateStyles(current, target, (style) => ({ ...style, ...patch })) : current;
        if (Object.keys(edges).length > 0) next = setEdges(next, target, edges);
        if (merge === true) next = mergeRange(next, target, "cells");
        if (merge === false) next = unmergeRange(next, target);
        return next;
      }),
    );
  };

  return (
    <Dialog title="Format Cells" className="ss-dialog--format" onClose={api.close}>
      <form className="ss-dialog__body ss-form ss-fc" onSubmit={submit}>
        <div className="ss-fc__tabs" role="tablist" aria-label="Format Cells">
          {FORMAT_TABS.map((each) => (
            <button key={each} type="button" role="tab" aria-selected={each === tab} className={each === tab ? "ss-fc__tab--on" : undefined} onClick={() => setTab(each)}>
              {each}
            </button>
          ))}
        </div>
        <div className="ss-fc__body" role="tabpanel" aria-label={tab}>
          {bodies[tab]}
        </div>
        <Buttons>
          <button type="submit" className="ss-button ss-button--primary">
            OK
          </button>
          <button type="button" className="ss-button" onClick={api.close}>
            Cancel
          </button>
        </Buttons>
      </form>
    </Dialog>
  );
}

/** Conditional formatting: its menu, its dialogs and the rules manager. */
import { useState } from "react";
import type { CSSProperties, FormEvent, ReactNode } from "react";

import { parseRangeName } from "../engine/address";
import type { Range } from "../engine/address";
import { BAR_COLORS, COLOR_SCALES, DATE_SPANS, ICON_SETS, RULE_FORMATS, addRule, blend, clearRules, describeRule, iconCount, rangesName, scalePoints } from "../engine/rules";
import type { RuleDraft } from "../engine/rules";
import { activeCell, activeSheet, change, selectedRanges } from "../engine/session";
import { inputText, getCell } from "../engine/workbook";
import type { CellState, CellStyle, Comparison, DateSpan, IconSetName, Rule, RuleTest, ScalePoint } from "../engine/workbook";
import type { SheetApi } from "./api";
import type { Command } from "./commands";
import { Buttons, Dialog } from "./dialogs";
import type { MenuItem } from "./Menu";
import { ColorField } from "./Palette";
import { RuleIcon } from "./ruleicons";

export const addRuleCommand =
  (draft: RuleDraft): Command =>
  (session) =>
    change(session, (sheet) => addRule(sheet, selectedRanges(session), draft));

/** Where the New Formatting Rule dialog opens. */
export interface RuleStart {
  type: number;
  look?: "scale2" | "scale3" | "bar" | "icons";
}

export type QuickKind = "greater" | "less" | "between" | "equal" | "text" | "date" | "duplicate" | "top" | "bottom" | "above" | "below";

// ---- The menu -----------------------------------------------------------

const gradientOf = (colors: string[]) => `linear-gradient(180deg, ${[...colors].reverse().join(", ")})`;

function BarSwatch({ color, gradient }: { color: string; gradient: boolean }) {
  return (
    <span className="ss-ruleswatch ss-ruleswatch--bars" aria-hidden="true">
      {[0.55, 1, 0.3, 0.8].map((share, index) => (
        <i key={index} style={{ width: `${share * 100}%`, background: gradient ? `linear-gradient(90deg, ${color}, ${blend(color, "#ffffff", 0.85)})` : color }} />
      ))}
    </span>
  );
}

export function ruleMenu(api: SheetApi): MenuItem[] {
  const quick = (label: string, kind: QuickKind): MenuItem => ({ label, onPick: () => api.open("quickRule", kind) });
  const more = (type: number, look?: RuleStart["look"]): MenuItem[] => [{ kind: "separator" }, { label: "More Rules...", onPick: () => api.open("newRule", { type, look } satisfies RuleStart) }];
  const pick = (close: () => void, draft: RuleDraft) => {
    close();
    api.run(addRuleCommand(draft));
  };
  const bars = (gradient: boolean): MenuItem => ({
    kind: "custom",
    render: (close) => (
      <div className="ss-rulegallery ss-rulegallery--three">
        {BAR_COLORS.map((color) => (
          <button key={color} type="button" title={`${gradient ? "Gradient" : "Solid"} data bar`} onClick={() => pick(close, { kind: "bar", color, gradient, min: { type: "min", color }, max: { type: "max", color } })}>
            <BarSwatch color={color} gradient={gradient} />
          </button>
        ))}
      </div>
    ),
  });
  const iconGroups = ["Directional", "Shapes", "Indicators", "Ratings"] as const;
  return [
    {
      label: "Highlight Cells Rules",
      submenu: [
        quick("Greater Than...", "greater"),
        quick("Less Than...", "less"),
        quick("Between...", "between"),
        quick("Equal To...", "equal"),
        quick("Text that Contains...", "text"),
        quick("A Date Occurring...", "date"),
        quick("Duplicate Values...", "duplicate"),
        ...more(1),
      ],
    },
    {
      label: "Top/Bottom Rules",
      submenu: [quick("Top 10 Items...", "top"), quick("Bottom 10 Items...", "bottom"), quick("Above Average...", "above"), quick("Below Average...", "below"), ...more(2)],
    },
    { label: "Data Bars", submenu: [{ kind: "heading", label: "Gradient Fill" }, bars(true), { kind: "heading", label: "Solid Fill" }, bars(false), ...more(0, "bar")] },
    {
      label: "Color Scales",
      submenu: [
        { kind: "heading", label: "Color Scales" },
        {
          kind: "custom",
          render: (close) => (
            <div className="ss-rulegallery ss-rulegallery--four">
              {COLOR_SCALES.map((scale) => (
                <button key={scale.label} type="button" title={scale.label} onClick={() => pick(close, { kind: "scale", points: scalePoints(scale.colors) })}>
                  <span className="ss-ruleswatch" style={{ background: gradientOf(scale.colors) }} aria-hidden="true" />
                </button>
              ))}
            </div>
          ),
        },
        ...more(0, "scale2"),
      ],
    },
    {
      label: "Icon Sets",
      submenu: [
        ...iconGroups.flatMap((group): MenuItem[] => [
          { kind: "heading", label: group },
          {
            kind: "custom",
            render: (close) => (
              <div className="ss-rulegallery ss-rulegallery--icons">
                {ICON_SETS.filter((each) => each.group === group).map((each) => (
                  <button key={each.name} type="button" title={each.label} onClick={() => pick(close, { kind: "icons", set: each.name })}>
                    {Array.from({ length: each.count }, (_, index) => (
                      <RuleIcon key={index} set={each.name} index={index} />
                    ))}
                  </button>
                ))}
              </div>
            ),
          },
        ]),
        ...more(0, "icons"),
      ],
    },
    { kind: "separator" },
    { label: "New Rule...", onPick: () => api.open("newRule") },
    {
      label: "Clear Rules",
      submenu: [
        { label: "Clear Rules from Selected Cells", onPick: () => api.run((s) => change(s, (sheet) => clearRules(sheet, selectedRanges(s)))) },
        { label: "Clear Rules from Entire Sheet", onPick: () => api.run((s) => change(s, (sheet) => clearRules(sheet))) },
      ],
    },
    { label: "Manage Rules...", onPick: () => api.open("manageRules") },
  ];
}

// ---- Choosing a format --------------------------------------------------

const sameStyle = (a: CellStyle, b: CellStyle) => JSON.stringify(a) === JSON.stringify(b);
const edgeOf = (style: CellStyle) => (style.top ? `1px solid ${style.top.color}` : undefined);

export function formatCss(style: CellStyle): CSSProperties {
  return {
    background: style.fill,
    color: style.color,
    fontWeight: style.bold ? 700 : undefined,
    fontStyle: style.italic ? "italic" : undefined,
    textDecorationLine: [style.underline && "underline", style.strike && "line-through"].filter(Boolean).join(" ") || undefined,
    outline: edgeOf(style),
  };
}

function FormatChoice({ value, onChange }: { value: CellStyle; onChange: (style: CellStyle) => void }) {
  const preset = RULE_FORMATS.findIndex((each) => sameStyle(each.format, value));
  const [custom, setCustom] = useState(preset < 0);
  const set = (patch: CellStyle) => onChange(Object.fromEntries(Object.entries({ ...value, ...patch }).filter(([, each]) => each !== undefined && each !== false)) as CellStyle);
  const flag = (key: "bold" | "italic" | "strike", label: string) => (
    <label className="ss-check" key={key}>
      <input type="checkbox" checked={!!value[key]} onChange={(event) => set({ [key]: event.currentTarget.checked })} />
      {label}
    </label>
  );
  const line = { style: "thin", color: value.top?.color ?? "#000000" } as const;
  return (
    <div className="ss-formatchoice">
      <select
        aria-label="Format"
        value={custom ? "custom" : String(Math.max(0, preset))}
        onChange={(event) => {
          const chosen = event.currentTarget.value;
          setCustom(chosen === "custom");
          if (chosen !== "custom") onChange(RULE_FORMATS[Number(chosen)].format);
        }}
      >
        {RULE_FORMATS.map((each, index) => (
          <option key={each.label} value={index}>
            {each.label}
          </option>
        ))}
        <option value="custom">Custom Format...</option>
      </select>
      {custom && (
        <div className="ss-formatchoice__custom">
          {flag("bold", "Bold")}
          {flag("italic", "Italic")}
          <label className="ss-check">
            <input type="checkbox" checked={!!value.underline} onChange={(event) => set({ underline: event.currentTarget.checked ? "single" : undefined })} />
            Underline
          </label>
          {flag("strike", "Strikethrough")}
          <label className="ss-check">
            <input type="checkbox" checked={!!value.top} onChange={(event) => set(event.currentTarget.checked ? { top: line, right: line, bottom: line, left: line } : { top: undefined, right: undefined, bottom: undefined, left: undefined })} />
            Border
          </label>
          <span className="ss-formatchoice__color">
            Text <ColorField label="Rule text color" value={value.color} none="Automatic" onPick={(color) => set({ color })} />
          </span>
          <span className="ss-formatchoice__color">
            Fill <ColorField label="Rule fill color" value={value.fill} none="No Fill" onPick={(fill) => set({ fill })} />
          </span>
        </div>
      )}
    </div>
  );
}

function OkCancel({ onCancel }: { onCancel: () => void }) {
  return (
    <Buttons>
      <button type="submit" className="ss-button ss-button--primary">
        OK
      </button>
      <button type="button" className="ss-button" onClick={onCancel}>
        Cancel
      </button>
    </Buttons>
  );
}

// ---- The quick dialogs --------------------------------------------------

const QUICK: Record<QuickKind, { title: string; lead: string }> = {
  greater: { title: "Greater Than", lead: "Format cells that are GREATER THAN:" },
  less: { title: "Less Than", lead: "Format cells that are LESS THAN:" },
  between: { title: "Between", lead: "Format cells that are BETWEEN:" },
  equal: { title: "Equal To", lead: "Format cells that are EQUAL TO:" },
  text: { title: "Text That Contains", lead: "Format cells that contain the text:" },
  date: { title: "A Date Occurring", lead: "Format cells that contain a date occurring:" },
  duplicate: { title: "Duplicate Values", lead: "Format cells that contain:" },
  top: { title: "Top 10 Items", lead: "Format cells that rank in the TOP:" },
  bottom: { title: "Bottom 10 Items", lead: "Format cells that rank in the BOTTOM:" },
  above: { title: "Above Average", lead: "Format cells that are ABOVE AVERAGE:" },
  below: { title: "Below Average", lead: "Format cells that are BELOW AVERAGE:" },
};

export function QuickRuleDialog({ api, arg }: { api: SheetApi; arg: unknown }) {
  const kind = arg as QuickKind;
  const at = activeCell(api.session);
  const held = inputText(getCell(activeSheet(api.session), at.row, at.col));
  const [a, setA] = useState(kind === "top" || kind === "bottom" ? "10" : held.startsWith("=") ? "" : held);
  const [b, setB] = useState("");
  const [when, setWhen] = useState<DateSpan>("yesterday");
  const [unique, setUnique] = useState(false);
  const [format, setFormat] = useState<CellStyle>(RULE_FORMATS[0].format);
  const submit = (event: FormEvent) => {
    event.preventDefault();
    const ops: Partial<Record<QuickKind, Comparison>> = { greater: ">", less: "<", between: "between", equal: "=" };
    const count = Math.max(1, Math.min(1000, Math.round(Number(a)) || 10));
    const test: RuleTest =
      kind === "text"
        ? { kind: "text", op: "contains", text: a }
        : kind === "date"
          ? { kind: "date", when }
          : kind === "duplicate"
            ? { kind: "repeat", unique }
            : kind === "top" || kind === "bottom"
              ? { kind: "rank", count, bottom: kind === "bottom", percent: false }
              : kind === "above" || kind === "below"
                ? { kind: "average", how: kind }
                : { kind: "value", op: ops[kind]!, a, b };
    if ((test.kind === "value" || test.kind === "text") && a.trim() === "") return;
    api.run(addRuleCommand({ kind: "highlight", test, format }));
    api.close();
  };
  const typed = kind !== "date" && kind !== "duplicate" && kind !== "above" && kind !== "below";
  return (
    <Dialog title={QUICK[kind].title} className="ss-dialog--quickrule" onClose={api.close}>
      <form className="ss-dialog__body ss-form" onSubmit={submit}>
        <p className="ss-form__lead">
          <b>{QUICK[kind].lead}</b>
        </p>
        <div className="ss-quickrule">
          {typed && <input data-first aria-label="Value" className={kind === "top" || kind === "bottom" ? "ss-form__number" : undefined} value={a} onChange={(event) => setA(event.currentTarget.value)} />}
          {kind === "between" && (
            <>
              <span>and</span>
              <input aria-label="Second value" value={b} onChange={(event) => setB(event.currentTarget.value)} />
            </>
          )}
          {kind === "date" && (
            <select data-first aria-label="When" value={when} onChange={(event) => setWhen(event.currentTarget.value as DateSpan)}>
              {DATE_SPANS.map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          )}
          {kind === "duplicate" && (
            <select data-first aria-label="Which values" value={unique ? "unique" : "duplicate"} onChange={(event) => setUnique(event.currentTarget.value === "unique")}>
              <option value="duplicate">duplicate</option>
              <option value="unique">unique</option>
            </select>
          )}
          <span>{kind === "above" || kind === "below" ? "for the selected range with" : kind === "duplicate" ? "values with" : "with"}</span>
          <FormatChoice value={format} onChange={setFormat} />
        </div>
        <OkCancel onCancel={api.close} />
      </form>
    </Dialog>
  );
}

// ---- New Formatting Rule ------------------------------------------------

const RULE_TYPES = [
  "Format all cells based on their values",
  "Format only cells that contain",
  "Format only top or bottom ranked values",
  "Format only values that are above or below average",
  "Format only unique or duplicate values",
  "Use a formula to determine which cells to format",
  "Use a state to determine which rows or columns to format",
];

const POINT_TYPES: [ScalePoint["type"], string][] = [
  ["min", "Lowest Value"],
  ["number", "Number"],
  ["percent", "Percent"],
  ["formula", "Formula"],
  ["percentile", "Percentile"],
  ["max", "Highest Value"],
];
const AVERAGES: [Extract<RuleTest, { kind: "average" }>["how"], string][] = [
  ["above", "above"],
  ["below", "below"],
  ["aboveEqual", "equal or above"],
  ["belowEqual", "equal or below"],
  ["above1", "1 std dev above"],
  ["below1", "1 std dev below"],
  ["above2", "2 std dev above"],
  ["below2", "2 std dev below"],
  ["above3", "3 std dev above"],
  ["below3", "3 std dev below"],
];
const COMPARISONS: [Comparison, string][] = [
  ["between", "between"],
  ["notBetween", "not between"],
  ["=", "equal to"],
  ["<>", "not equal to"],
  [">", "greater than"],
  ["<", "less than"],
  [">=", "greater than or equal to"],
  ["<=", "less than or equal to"],
];
const STATES: [CellState, string][] = [
  ["hover", "Hover"],
  ["active", "Active"],
  ["selected", "Selected"],
  ["readonly", "Read-only"],
];

interface Form {
  type: number;
  look: "scale2" | "scale3" | "bar" | "icons";
  points: [ScalePoint, ScalePoint, ScalePoint];
  barColor: string;
  gradient: boolean;
  barOnly: boolean;
  set: IconSetName;
  reverse: boolean;
  iconOnly: boolean;
  what: "value" | "text" | "date" | "blank" | "noBlank" | "error" | "noError";
  op: Comparison;
  a: string;
  b: string;
  textOp: Extract<RuleTest, { kind: "text" }>["op"];
  text: string;
  when: DateSpan;
  bottom: boolean;
  count: string;
  percent: boolean;
  how: Extract<RuleTest, { kind: "average" }>["how"];
  unique: boolean;
  formula: string;
  state: CellState;
  scope: "row" | "col" | "cell";
  format: CellStyle;
}

function formOf(rule: Rule | RuleDraft | undefined, start: RuleStart): Form {
  const form: Form = {
    type: start.type,
    look: start.look ?? "scale2",
    points: [{ type: "min", color: "#f8696b" }, { type: "percentile", value: "50", color: "#ffeb84" }, { type: "max", color: "#63be7b" }],
    barColor: BAR_COLORS[0],
    gradient: true,
    barOnly: false,
    set: "arrows3",
    reverse: false,
    iconOnly: false,
    what: "value",
    op: "between",
    a: "",
    b: "",
    textOp: "contains",
    text: "",
    when: "yesterday",
    bottom: false,
    count: "10",
    percent: false,
    how: "above",
    unique: false,
    formula: "",
    state: "hover",
    scope: "row",
    format: RULE_FORMATS[0].format,
  };
  if (!rule) return form;
  if (rule.kind === "scale") {
    const three = rule.points.length === 3;
    return { ...form, type: 0, look: three ? "scale3" : "scale2", points: [rule.points[0], three ? rule.points[1] : form.points[1], rule.points[rule.points.length - 1]] };
  }
  if (rule.kind === "bar") return { ...form, type: 0, look: "bar", barColor: rule.color, gradient: rule.gradient, barOnly: !!rule.barOnly, points: [rule.min, form.points[1], rule.max] };
  if (rule.kind === "icons") return { ...form, type: 0, look: "icons", set: rule.set, reverse: !!rule.reverse, iconOnly: !!rule.iconOnly };
  if (rule.kind === "state") return { ...form, type: 6, state: rule.state, scope: rule.scope, format: rule.format };
  const test = rule.test;
  const base = { ...form, format: rule.format };
  switch (test.kind) {
    case "value":
      return { ...base, type: 1, what: "value", op: test.op, a: test.a, b: test.b ?? "" };
    case "text":
      return { ...base, type: 1, what: "text", textOp: test.op, text: test.text };
    case "date":
      return { ...base, type: 1, what: "date", when: test.when };
    case "blank":
      return { ...base, type: 1, what: test.blank ? "blank" : "noBlank" };
    case "error":
      return { ...base, type: 1, what: test.error ? "error" : "noError" };
    case "rank":
      return { ...base, type: 2, bottom: test.bottom, count: String(test.count), percent: test.percent };
    case "average":
      return { ...base, type: 3, how: test.how };
    case "repeat":
      return { ...base, type: 4, unique: test.unique };
    case "formula":
      return { ...base, type: 5, formula: test.formula };
  }
}

function draftOf(form: Form): RuleDraft | null {
  const { format } = form;
  const highlight = (test: RuleTest): RuleDraft => ({ kind: "highlight", test, format });
  switch (form.type) {
    case 0:
      if (form.look === "bar") return { kind: "bar", color: form.barColor, gradient: form.gradient, barOnly: form.barOnly || undefined, min: form.points[0], max: form.points[2] };
      if (form.look === "icons") return { kind: "icons", set: form.set, reverse: form.reverse || undefined, iconOnly: form.iconOnly || undefined };
      return { kind: "scale", points: form.look === "scale3" ? form.points : [form.points[0], form.points[2]] };
    case 1:
      if (form.what === "value") return form.a.trim() === "" ? null : highlight({ kind: "value", op: form.op, a: form.a, b: form.b });
      if (form.what === "text") return form.text === "" ? null : highlight({ kind: "text", op: form.textOp, text: form.text });
      if (form.what === "date") return highlight({ kind: "date", when: form.when });
      if (form.what === "blank" || form.what === "noBlank") return highlight({ kind: "blank", blank: form.what === "blank" });
      return highlight({ kind: "error", error: form.what === "error" });
    case 2:
      return highlight({ kind: "rank", count: Math.max(1, Math.min(1000, Math.round(Number(form.count)) || 10)), bottom: form.bottom, percent: form.percent });
    case 3:
      return highlight({ kind: "average", how: form.how });
    case 4:
      return highlight({ kind: "repeat", unique: form.unique });
    case 5:
      return form.formula.trim() === "" ? null : highlight({ kind: "formula", formula: form.formula.trim() });
    default:
      return { kind: "state", state: form.state, scope: form.scope, format };
  }
}

function options<T extends string>(list: [T, string][]): ReactNode {
  return list.map(([value, label]) => (
    <option key={value} value={value}>
      {label}
    </option>
  ));
}

/** A picture of what a rule does, for the editor's preview and the manager's list. */
export function RulePreview({ rule }: { rule: Rule | RuleDraft }) {
  if (rule.kind === "scale") return <span className="ss-rulepreview" style={{ background: `linear-gradient(90deg, ${rule.points.map((point) => point.color).join(", ")})` }} />;
  if (rule.kind === "bar") {
    return (
      <span className="ss-rulepreview">
        <i style={{ background: rule.gradient ? `linear-gradient(90deg, ${rule.color}, ${blend(rule.color, "#ffffff", 0.85)})` : rule.color }} />
      </span>
    );
  }
  if (rule.kind === "icons") {
    return (
      <span className="ss-rulepreview ss-rulepreview--icons">
        {Array.from({ length: iconCount(rule.set) }, (_, index) => (
          <RuleIcon key={index} set={rule.set} index={rule.reverse ? iconCount(rule.set) - 1 - index : index} size={14} />
        ))}
      </span>
    );
  }
  return (
    <span className="ss-rulepreview" style={formatCss(rule.format)}>
      AaBbCcYyZz
    </span>
  );
}

export function RuleEditor(props: { rule?: Rule | RuleDraft; start?: RuleStart; onDone: (draft: RuleDraft) => void; onCancel: () => void }) {
  const [form, setForm] = useState(() => formOf(props.rule, props.start ?? { type: 0 }));
  const set = (patch: Partial<Form>) => setForm((now) => ({ ...now, ...patch }));
  const draft = draftOf(form);
  const point = (index: 0 | 1 | 2, patch: Partial<ScalePoint>) => {
    const points = [...form.points] as Form["points"];
    points[index] = { ...points[index], ...patch };
    set({ points });
  };
  const shownPoints: (0 | 1 | 2)[] = form.look === "scale3" ? [0, 1, 2] : [0, 2];
  const formatRow = (
    <div className="ss-ruleform__row">
      <span>Format:</span>
      <FormatChoice value={form.format} onChange={(format) => set({ format })} />
    </div>
  );
  const bodies: ReactNode[] = [
    <>
      <div className="ss-ruleform__row">
        <span>Format style:</span>
        <select aria-label="Format style" value={form.look} onChange={(event) => set({ look: event.currentTarget.value as Form["look"] })}>
          <option value="scale2">2-Color Scale</option>
          <option value="scale3">3-Color Scale</option>
          <option value="bar">Data Bar</option>
          <option value="icons">Icon Sets</option>
        </select>
      </div>
      {form.look !== "icons" && (
        <div className="ss-ruleform__points" style={{ gridTemplateColumns: `60px repeat(${shownPoints.length}, minmax(0, 1fr))` }}>
          <span />
          {shownPoints.map((index) => (
            <b key={index}>{index === 0 ? "Minimum" : index === 1 ? "Midpoint" : "Maximum"}</b>
          ))}
          <span>Type:</span>
          {shownPoints.map((index) => (
            <select key={index} aria-label={`Type ${index}`} value={form.points[index].type} onChange={(event) => point(index, { type: event.currentTarget.value as ScalePoint["type"] })}>
              {options(POINT_TYPES.filter(([type]) => (index === 0 ? type !== "max" : index === 2 ? type !== "min" : type !== "min" && type !== "max")))}
            </select>
          ))}
          <span>Value:</span>
          {shownPoints.map((index) => {
            const fixed = form.points[index].type === "min" || form.points[index].type === "max";
            return <input key={index} aria-label={`Value ${index}`} disabled={fixed} placeholder={fixed ? (index === 0 ? "(Lowest Value)" : "(Highest Value)") : ""} value={fixed ? "" : form.points[index].value ?? ""} onChange={(event) => point(index, { value: event.currentTarget.value })} />;
          })}
          {form.look !== "bar" && (
            <>
              <span>Color:</span>
              {shownPoints.map((index) => (
                <ColorField key={index} label={`Color ${index}`} value={form.points[index].color} none="Automatic" onPick={(color) => point(index, { color: color ?? "#ffffff" })} />
              ))}
            </>
          )}
        </div>
      )}
      {form.look === "bar" && (
        <div className="ss-ruleform__row">
          <span>Bar:</span>
          <select aria-label="Fill" value={form.gradient ? "gradient" : "solid"} onChange={(event) => set({ gradient: event.currentTarget.value === "gradient" })}>
            <option value="gradient">Gradient Fill</option>
            <option value="solid">Solid Fill</option>
          </select>
          <ColorField label="Bar color" value={form.barColor} none="Automatic" onPick={(color) => set({ barColor: color ?? BAR_COLORS[0] })} />
          <label className="ss-check">
            <input type="checkbox" checked={form.barOnly} onChange={(event) => set({ barOnly: event.currentTarget.checked })} />
            Show Bar Only
          </label>
        </div>
      )}
      {form.look === "icons" && (
        <div className="ss-ruleform__row">
          <span>Icon style:</span>
          <select aria-label="Icon style" value={form.set} onChange={(event) => set({ set: event.currentTarget.value as IconSetName })}>
            {options(ICON_SETS.map((each): [IconSetName, string] => [each.name, each.label]))}
          </select>
          <label className="ss-check">
            <input type="checkbox" checked={form.reverse} onChange={(event) => set({ reverse: event.currentTarget.checked })} />
            Reverse Icon Order
          </label>
          <label className="ss-check">
            <input type="checkbox" checked={form.iconOnly} onChange={(event) => set({ iconOnly: event.currentTarget.checked })} />
            Show Icon Only
          </label>
        </div>
      )}
    </>,
    <>
      <div className="ss-ruleform__row">
        <select aria-label="Cells with" value={form.what} onChange={(event) => set({ what: event.currentTarget.value as Form["what"] })}>
          {options<Form["what"]>([
            ["value", "Cell Value"],
            ["text", "Specific Text"],
            ["date", "Dates Occurring"],
            ["blank", "Blanks"],
            ["noBlank", "No Blanks"],
            ["error", "Errors"],
            ["noError", "No Errors"],
          ])}
        </select>
        {form.what === "value" && (
          <>
            <select aria-label="Comparison" value={form.op} onChange={(event) => set({ op: event.currentTarget.value as Comparison })}>
              {options(COMPARISONS)}
            </select>
            <input aria-label="Value" value={form.a} onChange={(event) => set({ a: event.currentTarget.value })} />
            {(form.op === "between" || form.op === "notBetween") && (
              <>
                <span>and</span>
                <input aria-label="Second value" value={form.b} onChange={(event) => set({ b: event.currentTarget.value })} />
              </>
            )}
          </>
        )}
        {form.what === "text" && (
          <>
            <select aria-label="Text test" value={form.textOp} onChange={(event) => set({ textOp: event.currentTarget.value as Form["textOp"] })}>
              {options<Form["textOp"]>([
                ["contains", "containing"],
                ["excludes", "not containing"],
                ["begins", "beginning with"],
                ["ends", "ending with"],
              ])}
            </select>
            <input aria-label="Text" value={form.text} onChange={(event) => set({ text: event.currentTarget.value })} />
          </>
        )}
        {form.what === "date" && (
          <select aria-label="When" value={form.when} onChange={(event) => set({ when: event.currentTarget.value as DateSpan })}>
            {options(DATE_SPANS)}
          </select>
        )}
      </div>
      {formatRow}
    </>,
    <>
      <div className="ss-ruleform__row">
        <select aria-label="Top or bottom" value={form.bottom ? "bottom" : "top"} onChange={(event) => set({ bottom: event.currentTarget.value === "bottom" })}>
          <option value="top">Top</option>
          <option value="bottom">Bottom</option>
        </select>
        <input aria-label="How many" className="ss-form__number" value={form.count} onChange={(event) => set({ count: event.currentTarget.value })} />
        <label className="ss-check">
          <input type="checkbox" checked={form.percent} onChange={(event) => set({ percent: event.currentTarget.checked })} />% of the selected range
        </label>
      </div>
      {formatRow}
    </>,
    <>
      <div className="ss-ruleform__row">
        <span>Format values that are:</span>
        <select aria-label="Against the average" value={form.how} onChange={(event) => set({ how: event.currentTarget.value as Form["how"] })}>
          {options(AVERAGES)}
        </select>
        <span>the average for the selected range</span>
      </div>
      {formatRow}
    </>,
    <>
      <div className="ss-ruleform__row">
        <span>Format all:</span>
        <select aria-label="Which values" value={form.unique ? "unique" : "duplicate"} onChange={(event) => set({ unique: event.currentTarget.value === "unique" })}>
          <option value="duplicate">duplicate</option>
          <option value="unique">unique</option>
        </select>
        <span>values in the selected range</span>
      </div>
      {formatRow}
    </>,
    <>
      <div className="ss-ruleform__row">
        <span>Format values where this formula is true:</span>
      </div>
      <div className="ss-ruleform__row">
        <input aria-label="Formula" className="ss-ruleform__wide" placeholder="=A1>10" value={form.formula} onChange={(event) => set({ formula: event.currentTarget.value })} />
      </div>
      {formatRow}
    </>,
    <>
      <div className="ss-ruleform__row">
        <span>When a cell is:</span>
        <select aria-label="State" value={form.state} onChange={(event) => set({ state: event.currentTarget.value as CellState })}>
          {options(STATES)}
        </select>
        <span>format its</span>
        <select aria-label="Scope" value={form.scope} onChange={(event) => set({ scope: event.currentTarget.value as Form["scope"] })}>
          <option value="row">Row</option>
          <option value="col">Column</option>
          <option value="cell">Cell</option>
        </select>
      </div>
      {formatRow}
    </>,
  ];
  return (
    <Dialog title={props.rule ? "Edit Formatting Rule" : "New Formatting Rule"} className="ss-dialog--rule" onClose={props.onCancel}>
      <form
        className="ss-dialog__body ss-form"
        onSubmit={(event) => {
          event.preventDefault();
          if (draft) props.onDone(draft);
        }}
      >
        <p className="ss-form__lead">Select a Rule Type:</p>
        <ul className="ss-ruletypes" role="listbox" aria-label="Rule type">
          {RULE_TYPES.map((label, index) => (
            <li key={label} role="option" aria-selected={form.type === index} className={form.type === index ? "ss-ruletypes__on" : undefined} onClick={() => set({ type: index })}>
              ► {label}
            </li>
          ))}
        </ul>
        <p className="ss-form__lead">Edit the Rule Description:</p>
        <div className="ss-ruleform">
          <b>{RULE_TYPES[form.type]}:</b>
          {bodies[form.type]}
          <div className="ss-ruleform__row">
            <span>Preview:</span>
            {draft ? <RulePreview rule={draft} /> : <span className="ss-rulepreview">No Format Set</span>}
          </div>
        </div>
        <OkCancel onCancel={props.onCancel} />
      </form>
    </Dialog>
  );
}

export function NewRuleDialog({ api, arg }: { api: SheetApi; arg: unknown }) {
  return (
    <RuleEditor
      start={arg as RuleStart | undefined}
      onCancel={api.close}
      onDone={(draft) => {
        api.run(addRuleCommand(draft));
        api.close();
      }}
    />
  );
}

// ---- The rules manager --------------------------------------------------

function parseRanges(text: string): Range[] | null {
  const ranges = text.split(",").map((part) => parseRangeName(part.trim().replace(/\$/g, "").toUpperCase()));
  return ranges.length > 0 && ranges.every((range) => range !== null) ? (ranges as Range[]) : null;
}

export function RulesManagerDialog({ api }: { api: SheetApi }) {
  const [rules, setRules] = useState<Rule[]>(activeSheet(api.session).rules);
  const [texts, setTexts] = useState<Record<number, string>>({});
  const [picked, setPicked] = useState(0);
  const [editing, setEditing] = useState<"new" | "edit" | null>(null);
  const apply = () => api.run((s) => change(s, (sheet) => ({ ...sheet, rules })));
  const at = Math.min(picked, rules.length - 1);
  const move = (step: number) => {
    const to = at + step;
    if (at < 0 || to < 0 || to >= rules.length) return;
    const next = [...rules];
    [next[at], next[to]] = [next[to], next[at]];
    setRules(next);
    setPicked(to);
  };
  if (editing) {
    return (
      <RuleEditor
        rule={editing === "edit" ? rules[at] : undefined}
        onCancel={() => setEditing(null)}
        onDone={(draft) => {
          if (editing === "edit") setRules(rules.map((rule, index) => (index === at ? ({ ...draft, id: rule.id, ranges: rule.ranges, stop: rule.stop } as Rule) : rule)));
          else {
            const id = rules.reduce((most, rule) => Math.max(most, rule.id), 0) + 1;
            setRules([{ ...draft, id, ranges: selectedRanges(api.session) } as Rule, ...rules]);
            setPicked(0);
          }
          setEditing(null);
        }}
      />
    );
  }
  return (
    <Dialog title="Conditional Formatting Rules Manager" className="ss-dialog--rules" onClose={api.close}>
      <form
        className="ss-dialog__body ss-form"
        onSubmit={(event) => {
          event.preventDefault();
          apply();
          api.close();
        }}
      >
        <p className="ss-form__lead">Formatting rules for this worksheet:</p>
        <div className="ss-rules__bar">
          <button type="button" className="ss-button ss-button--small" onClick={() => setEditing("new")}>
            New Rule...
          </button>
          <button type="button" className="ss-button ss-button--small" disabled={at < 0} onClick={() => setEditing("edit")}>
            Edit Rule...
          </button>
          <button type="button" className="ss-button ss-button--small" disabled={at < 0} onClick={() => setRules(rules.filter((_, index) => index !== at))}>
            Delete Rule
          </button>
          <button type="button" className="ss-button ss-button--small" aria-label="Move up" disabled={at <= 0} onClick={() => move(-1)}>
            ▲
          </button>
          <button type="button" className="ss-button ss-button--small" aria-label="Move down" disabled={at < 0 || at >= rules.length - 1} onClick={() => move(1)}>
            ▼
          </button>
        </div>
        <div className="ss-rules__list">
          <table>
            <thead>
              <tr>
                <th>Rule (applied in order shown)</th>
                <th>Format</th>
                <th>Applies to</th>
                <th>Stop If True</th>
              </tr>
            </thead>
            <tbody>
              {rules.map((rule, index) => (
                <tr key={rule.id} className={index === at ? "ss-rules__on" : undefined} onClick={() => setPicked(index)}>
                  <td>{describeRule(rule)}</td>
                  <td>
                    <RulePreview rule={rule} />
                  </td>
                  <td>
                    <input
                      aria-label="Applies to"
                      value={texts[rule.id] ?? rangesName(rule.ranges)}
                      onChange={(event) => {
                        const text = event.currentTarget.value;
                        setTexts({ ...texts, [rule.id]: text });
                        const ranges = parseRanges(text);
                        if (ranges) setRules(rules.map((each) => (each.id === rule.id ? { ...each, ranges } : each)));
                      }}
                    />
                  </td>
                  <td>
                    <input type="checkbox" aria-label="Stop if true" checked={!!rule.stop} onChange={(event) => setRules(rules.map((each) => (each.id === rule.id ? { ...each, stop: event.currentTarget.checked || undefined } : each)))} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Buttons>
          <button type="submit" className="ss-button ss-button--primary">
            OK
          </button>
          <button type="button" className="ss-button" onClick={api.close}>
            Close
          </button>
          <button type="button" className="ss-button" onClick={apply}>
            Apply
          </button>
        </Buttons>
      </form>
    </Dialog>
  );
}

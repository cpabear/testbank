import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";

import { columnKind, columnValues, filterBlock } from "../engine/filters";
import type { FilterOwner } from "../engine/filters";
import { activeSheet } from "../engine/session";
import type { TestOp } from "../engine/workbook";
import type { SheetApi } from "./api";
import { useSkin } from "./skins/skin";
import { Menu } from "./Menu";
import type { MenuItem, MenuPlace } from "./Menu";
import { criterionCommand, filterColumnName, readerOf, sortFilterCommand } from "./tables";

export interface FilterTarget {
  owner: FilterOwner;
  col: number;
  /** The button the panel hangs from. */
  x: number;
  y: number;
}

/** What the custom filter dialog is opened with. */
export interface CustomFilterArg {
  owner: FilterOwner;
  col: number;
  first?: TestOp;
  second?: TestOp;
}

export interface TopFilterArg {
  owner: FilterOwner;
  col: number;
}

/** The panel under a filter's drop-down button: sorting, tests, and a list to tick. */
export function FilterPanel({ api, target, onClose }: { api: SheetApi; target: FilterTarget; onClose: () => void }) {
  const { session, calc } = api;
  const { icon } = useSkin();
  const { owner, col } = target;
  const sheet = activeSheet(session);
  const read = useMemo(() => readerOf(session.workbook, session.active, calc), [session.workbook, session.active, calc]);
  const values = useMemo(() => columnValues(sheet, owner, col, read), [sheet, owner, col, read]);
  const numeric = useMemo(() => columnKind(sheet, owner, col, read) === "number", [sheet, owner, col, read]);
  const block = filterBlock(sheet, owner);
  const [kept, setKept] = useState(() => new Set(values.filter((each) => each.kept).map((each) => each.text)));
  const [search, setSearch] = useState("");
  const [sub, setSub] = useState<MenuPlace | null>(null);
  const box = useRef<HTMLDivElement>(null);
  const [spot, setSpot] = useState<{ left: number; top: number } | null>(null);

  useLayoutEffect(() => {
    const element = box.current!;
    const left = Math.min(target.x, window.innerWidth - element.offsetWidth - 2);
    const top = Math.min(target.y, window.innerHeight - element.offsetHeight - 2);
    setSpot({ left: Math.max(2, left), top: Math.max(2, top) });
  }, [target.x, target.y]);

  useEffect(() => {
    const onDown = (event: PointerEvent) => {
      if (!(event.target as HTMLElement).closest?.(".ss-menu")) onClose();
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      event.stopPropagation();
      onClose();
    };
    document.addEventListener("pointerdown", onDown, true);
    document.addEventListener("keydown", onKey, true);
    return () => {
      document.removeEventListener("pointerdown", onDown, true);
      document.removeEventListener("keydown", onKey, true);
    };
  }, [onClose]);

  if (!block) return null;
  const name = filterColumnName(session, owner, col);
  const filtered = block.criteria[col] !== undefined;
  const shown = values.filter((each) => each.text.toLowerCase().includes(search.trim().toLowerCase()));
  const run = (command: Parameters<SheetApi["run"]>[0]) => {
    onClose();
    api.run(command);
  };
  const custom = (first?: TestOp, second?: TestOp) => () => {
    onClose();
    api.open("customFilter", { owner, col, first, second } satisfies CustomFilterArg);
  };
  const tests: MenuItem[] = numeric
    ? [
        { label: "Equals...", onPick: custom("=") },
        { label: "Does Not Equal...", onPick: custom("<>") },
        { kind: "separator" },
        { label: "Greater Than...", onPick: custom(">") },
        { label: "Greater Than Or Equal To...", onPick: custom(">=") },
        { label: "Less Than...", onPick: custom("<") },
        { label: "Less Than Or Equal To...", onPick: custom("<=") },
        { label: "Between...", onPick: custom(">=", "<=") },
        { kind: "separator" },
        {
          label: "Top 10...",
          onPick: () => {
            onClose();
            api.open("topFilter", { owner, col } satisfies TopFilterArg);
          },
        },
        { label: "Above Average", onPick: () => run(criterionCommand(owner, col, { kind: "average", above: true })) },
        { label: "Below Average", onPick: () => run(criterionCommand(owner, col, { kind: "average", above: false })) },
        { kind: "separator" },
        { label: "Custom Filter...", onPick: custom() },
      ]
    : [
        { label: "Equals...", onPick: custom("=") },
        { label: "Does Not Equal...", onPick: custom("<>") },
        { kind: "separator" },
        { label: "Begins With...", onPick: custom("begins") },
        { label: "Ends With...", onPick: custom("ends") },
        { kind: "separator" },
        { label: "Contains...", onPick: custom("contains") },
        { label: "Does Not Contain...", onPick: custom("excludes") },
        { kind: "separator" },
        { label: "Custom Filter...", onPick: custom() },
      ];

  const accept = () => {
    const all = values.every((each) => kept.has(each.text));
    run(criterionCommand(owner, col, all ? null : { kind: "values", keep: [...kept] }));
  };
  const setAll = (on: boolean) => {
    const next = new Set(kept);
    for (const each of shown) {
      if (on) next.add(each.text);
      else next.delete(each.text);
    }
    setKept(next);
  };
  const row = (label: string, glyph: React.ReactNode, onPick: (() => void) | null, more = false) => (
    <button
      type="button"
      role="menuitem"
      className={`ss-menu__item${more && sub ? " ss-menu__item--open" : ""}`}
      disabled={onPick === null}
      onPointerEnter={(event) => {
        if (!more) return setSub(null);
        const rect = event.currentTarget.getBoundingClientRect();
        setSub({ x: rect.right - 2, y: rect.top - 3, flipX: rect.left + 2 });
      }}
      onClick={onPick ?? undefined}
    >
      <span className="ss-menu__icon">{glyph}</span>
      <span className="ss-menu__label">{label}</span>
      {(more || label.endsWith("Color")) && <span className="ss-menu__more">▸</span>}
    </button>
  );

  return (
    <div
      ref={box}
      role="dialog"
      aria-label={`Filter ${name}`}
      className="ss-menu ss-filterpanel"
      style={{ left: spot?.left ?? target.x, top: spot?.top ?? target.y, visibility: spot ? "visible" : "hidden" }}
      onMouseDown={(event) => {
        if (!(event.target as HTMLElement).closest("input")) event.preventDefault();
      }}
      onKeyDown={(event) => event.stopPropagation()}
    >
      {row("Sort Ascending", icon.sortUp, () => run(sortFilterCommand(owner, col, false)))}
      {row("Sort Descending", icon.sortDown, () => run(sortFilterCommand(owner, col, true)))}
      {row("Sort By Color", null, null)}
      <div className="ss-menu__rule" role="separator" />
      {row(`Clear Filter From "${name}"`, icon.filterClear, filtered ? () => run(criterionCommand(owner, col, null)) : null)}
      {row("Filter By Color", null, null)}
      {row(numeric ? "Number Filters" : "Text Filters", null, () => {}, true)}
      <div className="ss-filterpanel__body" onPointerEnter={() => setSub(null)}>
        <input
          aria-label="Search"
          placeholder="Search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") accept();
          }}
        />
        <div className="ss-filterpanel__all">
          <button type="button" onClick={() => setAll(true)}>
            <span className="ss-filterpanel__tick">✓</span> Check all
          </button>
          <button type="button" onClick={() => setAll(false)}>
            <span className="ss-filterpanel__cross">✗</span> Uncheck all
          </button>
        </div>
        <div className="ss-filterpanel__list" role="group" aria-label="Values">
          {shown.map((each) => (
            <label key={each.text}>
              <input
                type="checkbox"
                checked={kept.has(each.text)}
                onChange={(event) => {
                  const next = new Set(kept);
                  if (event.target.checked) next.add(each.text);
                  else next.delete(each.text);
                  setKept(next);
                }}
              />
              <span>{each.text === "" ? "(Blanks)" : each.text}</span>
            </label>
          ))}
        </div>
        <div className="ss-filterpanel__buttons">
          <button type="button" className="ss-button ss-button--small" disabled={kept.size === 0} onClick={accept}>
            OK
          </button>
          <button type="button" className="ss-button ss-button--small" onClick={onClose}>
            Cancel
          </button>
        </div>
      </div>
      {sub && <Menu items={tests} place={sub} label={numeric ? "Number Filters" : "Text Filters"} onClose={onClose} />}
    </div>
  );
}

import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";

import type { Sheet } from "../engine/workbook";

interface SheetTabsProps {
  sheets: Sheet[];
  active: number;
  canAdd: boolean;
  /** Tabs stacked at the left or right of the cells rather than in a row. */
  side?: boolean;
  /** The sheet whose name is being typed over, if any. */
  renaming: number | null;
  onShow: (index: number) => void;
  onAdd: () => void;
  onMenu: (index: number, x: number, y: number) => void;
  onStartRename: (index: number) => void;
  /** Called with null when the renaming was abandoned. */
  onRename: (index: number, name: string | null) => void;
}

/** Black or white, whichever reads on a color. */
function inkOn(color: string): string {
  const hex = /^#([0-9a-f]{6})$/i.exec(color)?.[1];
  if (!hex) return "#000";
  const [red, green, blue] = [0, 2, 4].map((at) => parseInt(hex.slice(at, at + 2), 16));
  return red * 0.299 + green * 0.587 + blue * 0.114 > 150 ? "#000" : "#fff";
}

/** The sheet tabs under the cells, with arrows for when they do not all fit. */
export function SheetTabs(props: SheetTabsProps) {
  const strip = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ left: false, right: false });
  const [name, setName] = useState("");

  const measure = () => {
    const element = strip.current;
    if (!element) return;
    setEdges({
      left: element.scrollLeft > 0,
      right: element.scrollLeft + element.clientWidth < element.scrollWidth - 1,
    });
  };
  useEffect(() => {
    measure();
    const element = strip.current;
    if (!element) return;
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, [props.sheets.length]);

  useEffect(() => {
    strip.current?.querySelector(".ss-tab--on")?.scrollIntoView({ block: "nearest", inline: "nearest" });
    measure();
  }, [props.active, props.sheets.length]);

  useEffect(() => {
    if (props.renaming !== null) setName(props.sheets[props.renaming]?.name ?? "");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props.renaming]);

  const scroll = (by: number) => {
    strip.current?.scrollBy({ left: by });
    requestAnimationFrame(measure);
  };

  return (
    <div className={`ss-tabs${props.side ? " ss-tabs--side" : ""}`} onMouseDown={(event) => {
      if (!(event.target as HTMLElement).closest("input")) event.preventDefault();
    }}>
      {!props.side && (
        <>
          <button type="button" className="ss-tabs__arrow" aria-label="Scroll to earlier sheets" disabled={!edges.left} onClick={() => scroll(-90)}>
            <svg viewBox="0 0 8 8" aria-hidden="true">
              <path d="M6 0v8L1 4z" />
            </svg>
          </button>
          <button type="button" className="ss-tabs__arrow" aria-label="Scroll to later sheets" disabled={!edges.right} onClick={() => scroll(90)}>
            <svg viewBox="0 0 8 8" aria-hidden="true">
              <path d="M2 0v8l5-4z" />
            </svg>
          </button>
        </>
      )}
      <div ref={strip} className="ss-tabs__strip" role="tablist" aria-label="Sheets" onScroll={measure}>
        {props.sheets.map((sheet, index) =>
          sheet.hidden ? null : props.renaming === index ? (
            <input
              key={sheet.id}
              className="ss-tab ss-tab--on ss-tab--naming"
              aria-label="Sheet name"
              value={name}
              size={Math.max(4, name.length)}
              autoFocus
              spellCheck={false}
              onFocus={(event) => event.currentTarget.select()}
              onChange={(event) => setName(event.currentTarget.value)}
              onBlur={() => props.onRename(index, name.trim())}
              onKeyDown={(event) => {
                event.stopPropagation();
                if (event.key === "Enter") event.currentTarget.blur();
                else if (event.key === "Escape") props.onRename(index, null);
              }}
            />
          ) : (
            <button
              key={sheet.id}
              type="button"
              role="tab"
              aria-selected={index === props.active}
              className={`ss-tab${index === props.active ? " ss-tab--on" : ""}${sheet.tabColor ? " ss-tab--colored" : ""}`}
              style={sheet.tabColor ? ({ "--ss-tab-color": sheet.tabColor, "--ss-tab-ink": inkOn(sheet.tabColor) } as CSSProperties) : undefined}
              onClick={() => props.onShow(index)}
              onDoubleClick={() => props.onStartRename(index)}
              onContextMenu={(event) => {
                event.preventDefault();
                props.onMenu(index, event.clientX, event.clientY);
              }}
            >
              {sheet.name}
            </button>
          ),
        )}
      </div>
      {props.canAdd && (
        <button type="button" className="ss-tabs__add" aria-label="New sheet" title="New sheet" onClick={props.onAdd}>
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <circle cx="8" cy="8" r="6.5" />
            <path d="M8 4.5v7M4.5 8h7" />
          </svg>
        </button>
      )}
    </div>
  );
}

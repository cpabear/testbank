import { TABLE_STYLE_GROUPS, tableLook } from "../engine/tablestyles";
import type { Border, Table } from "../engine/workbook";

const SAMPLE: Omit<Table, "style"> = {
  id: 0,
  name: "",
  range: { top: 0, left: 0, bottom: 4, right: 4 },
  header: true,
  total: false,
  bandRows: true,
  bandCols: false,
  firstCol: false,
  lastCol: false,
  filterButton: false,
  resizeHandle: false,
  autoExpand: false,
  totalList: false,
  criteria: {},
};
const PLACES = [0, 1, 2, 3, 4];

const edge = (border: Border | undefined) => (border ? `1px solid ${border.color}` : undefined);

/** A small picture of a table wearing one of the looks. */
function Swatch({ style }: { style: string }) {
  const table = { ...SAMPLE, style };
  return (
    <span className="ss-tablelook" aria-hidden="true">
      {PLACES.map((row) =>
        PLACES.map((col) => {
          const look = tableLook(table, row, col);
          return (
            <i
              key={`${row}:${col}`}
              style={{
                background: look.fill ?? "#fff",
                color: look.color ?? "#000",
                borderTop: edge(look.top),
                borderLeft: edge(look.left),
                borderBottom: edge(look.bottom),
                borderRight: edge(look.right),
              }}
            />
          );
        }),
      )}
    </span>
  );
}

/** Every table look, in rows of seven under Light, Medium and Dark. */
export function TableGallery({ current, onPick }: { current?: string; onPick: (style: string) => void }) {
  return (
    <div className="ss-tablegallery">
      {TABLE_STYLE_GROUPS.map((group) => (
        <div key={group.title}>
          <div className="ss-menu__heading">{group.title}</div>
          <div className="ss-tablegallery__grid">
            {group.names.map((name) => (
              <button
                key={name}
                type="button"
                title={`Table Style ${group.title} ${name.replace(/\D+/, "")}`}
                aria-label={`Table Style ${group.title} ${name.replace(/\D+/, "")}`}
                className={`ss-tablegallery__item${name === current ? " ss-tablegallery__item--on" : ""}`}
                onClick={() => onPick(name)}
              >
                <Swatch style={name} />
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

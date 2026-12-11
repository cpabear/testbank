import { useEffect, useState } from "react";

import type { Table } from "../engine/workbook";
import type { SheetApi } from "./api";
import { useSkin } from "./skins/skin";
import { BigDrop, Group } from "./ribbonparts";
import { TableGallery } from "./TableGallery";
import { attempt, renameTable, styleTable, tableHeader, tableOption, tableToRange, tableTotal } from "./tables";

/** The ribbon tab that shows while the selection is inside a table. */
export function TableDesign({ api, table }: { api: SheetApi; table: Table }) {
  const { icon } = useSkin();
  const [name, setName] = useState(table.name);
  useEffect(() => setName(table.name), [table.id, table.name]);
  const rename = () => {
    const wanted = name.trim();
    if (wanted === table.name) return;
    if (!attempt(api, renameTable(table.id, wanted))) setName(table.name);
  };
  const option = (label: string, on: boolean, set: (next: boolean) => void) => (
    <label className="ss-rb__check">
      <input type="checkbox" checked={on} onChange={(event) => set(event.target.checked)} />
      {label}
    </label>
  );
  const flag = (label: string, key: "bandRows" | "bandCols" | "firstCol" | "lastCol" | "resizeHandle" | "filterButton" | "totalList" | "autoExpand") =>
    option(label, table[key], (next) =>
      api.run(tableOption(table.id, key === "filterButton" && !next ? { filterButton: false, criteria: {} } : { [key]: next })),
    );

  return (
    <>
      <Group label="Properties">
        <div className="ss-rows ss-tabledesign__name">
          <label htmlFor="ss-table-name">Table Name:</label>
          <input
            id="ss-table-name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            onBlur={rename}
            onKeyDown={(event) => {
              event.stopPropagation();
              if (event.key === "Enter") event.currentTarget.blur();
              if (event.key === "Escape") setName(table.name);
            }}
          />
          <button type="button" className="ss-rb ss-rb--wide" title="Resize Table" onClick={() => api.open("resizeTable")}>
            {icon.table}
            <span>Resize Table</span>
          </button>
        </div>
      </Group>
      <Group label="Tools">
        <div className="ss-rows">
          <button type="button" className="ss-rb ss-rb--wide" title="Convert to Range" onClick={() => api.run(tableToRange(table.id))}>
            {icon.cells}
            <span>Convert to Range</span>
          </button>
          {flag("Allow Auto Expand", "autoExpand")}
        </div>
      </Group>
      <Group label="Table Style Options">
        <div className="ss-rows">
          {option("Header Row", table.header, (next) => attempt(api, tableHeader(table.id, next)))}
          {option("Total Row", table.total, (next) => attempt(api, tableTotal(table.id, next)))}
          {flag("Banded Rows", "bandRows")}
        </div>
        <div className="ss-rows">
          {flag("First Column", "firstCol")}
          {flag("Last Column", "lastCol")}
          {flag("Banded Columns", "bandCols")}
        </div>
        <div className="ss-rows">
          {flag("Resize Handle", "resizeHandle")}
          {flag("Filter Button", "filterButton")}
          {flag("Total Row List", "totalList")}
        </div>
      </Group>
      <Group label="Table Styles">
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
                  current={table.style}
                  onPick={(style) => {
                    close();
                    attempt(api, styleTable(style));
                  }}
                />
              ),
            },
          ]}
        />
      </Group>
    </>
  );
}

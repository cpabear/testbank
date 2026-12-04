import { useState } from "react";

import type { SheetApi } from "./api";

const TABS = ["HOME", "INSERT", "FORMULAS", "DATA", "VIEW"] as const;
type Tab = (typeof TABS)[number];

export function Ribbon({ api }: { api: SheetApi }) {
  const [tab, setTab] = useState<Tab>("HOME");
  void api;
  return (
    <div className="ss-ribbon" onMouseDown={(event) => event.preventDefault()}>
      <div className="ss-ribbon__tabs" role="tablist" aria-label="Ribbon">
        {TABS.map((each) => (
          <button
            key={each}
            type="button"
            role="tab"
            aria-selected={each === tab}
            className={`ss-ribbon__tab${each === tab ? " ss-ribbon__tab--on" : ""}`}
            onClick={() => setTab(each)}
          >
            {each}
          </button>
        ))}
      </div>
      <div className="ss-ribbon__body" role="tabpanel" aria-label={tab} />
    </div>
  );
}

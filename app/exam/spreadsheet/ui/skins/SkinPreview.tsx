/**
 * The prototype skins side by side, each a working spreadsheet holding the
 * same small schedule, so the looks can be compared on the same cells.
 */
import { useEffect, useReducer, useState } from "react";

import { FORMATS } from "../../engine/format";
import { change, newSession, selectRange } from "../../engine/session";
import type { Session } from "../../engine/session";
import { applyBorders, setCellInput, setLineSizes, setStyle } from "../../engine/workbook";
import type { Sheet } from "../../engine/workbook";
import { Spreadsheet } from "../Spreadsheet";
import { classic } from "./classic";
import { SKINS, SkinProvider, loadSkin } from "./skin";
import type { Skin, SkinName } from "./skin";
import "./preview.css";

const ROWS: string[][] = [
  ["Equipment", "50000"],
  ["Salvage", "5000"],
  ["Life (years)", "5"],
  [],
  ["Year", "Expense", "Accumulated", "Book value"],
  ...[0, 1, 2, 3, 4].map((index) => {
    const row = 6 + index;
    return [
      String(2026 + index),
      "=SLN($B$1,$B$2,$B$3)",
      index === 0 ? `=B${row}` : `=C${row - 1}+B${row}`,
      `=$B$1-C${row}`,
    ];
  }),
  ["Total", "=SUM(B6:B10)"],
];

function schedule(sheet: Sheet): Sheet {
  let next = sheet;
  ROWS.forEach((cells, row) => cells.forEach((text, col) => (next = setCellInput(next, row, col, text))));
  next = setLineSizes(next, "col", 0, 0, 84);
  next = setLineSizes(next, "col", 1, 3, 88);
  next = setStyle(next, { top: 0, left: 1, bottom: 1, right: 1 }, { format: FORMATS.comma });
  next = setStyle(next, { top: 5, left: 1, bottom: 10, right: 3 }, { format: FORMATS.comma });
  next = setStyle(next, { top: 4, left: 0, bottom: 4, right: 3 }, { bold: true });
  next = setStyle(next, { top: 4, left: 1, bottom: 4, right: 3 }, { align: "right" });
  next = applyBorders(next, { top: 4, left: 0, bottom: 4, right: 3 }, "bottom");
  next = setStyle(next, { top: 10, left: 0, bottom: 10, right: 1 }, { bold: true });
  next = applyBorders(next, { top: 10, left: 1, bottom: 10, right: 1 }, "topDoubleBottom");
  return next;
}

function demoSession(): Session {
  const filled = change(newSession(), schedule);
  return { ...selectRange(filled, { top: 5, left: 1, bottom: 9, right: 1 }), past: [], future: [] };
}

function Pane({ name, label, about }: { name: SkinName; label: string; about: string }) {
  const [session, update] = useReducer(
    (state: Session, edit: (session: Session) => Session) => edit(state),
    undefined,
    demoSession,
  );
  const [skin, setSkin] = useState<Skin | null>(name === "classic" ? classic : null);
  useEffect(() => {
    if (name !== "classic") void loadSkin(name).then(setSkin);
  }, [name]);
  return (
    <section className="skin-preview__pane" aria-label={label}>
      <header className="skin-preview__head">
        <h2>{label}</h2>
        <p>{about}</p>
        <a href={`/exam/aud-sample?skin=${name}`}>Try it in the exam</a>
      </header>
      <div role="dialog" aria-label={`Spreadsheet, ${label}`} className="exam-window exam-window--sheet skin-preview__window">
        <div className="exam-window__titlebar">
          <span className="exam-window__title">Spreadsheet</span>
          <button type="button" className="exam-window__save">
            Save &amp; Close
          </button>
        </div>
        {skin && (
          <SkinProvider value={skin}>
            <Spreadsheet session={session} update={update} active />
          </SkinProvider>
        )}
      </div>
    </section>
  );
}

export default function SkinPreview() {
  return (
    <div className="exam skin-preview">
      <h1>Spreadsheet skins: prototypes</h1>
      <p className="skin-preview__lede">
        The same spreadsheet in four looks. Every command is in the same place in each; only the icons,
        colors and a few shapes change. Each window works: type, format and open the menus.
      </p>
      <div className="skin-preview__grid">
        {SKINS.map((each) => (
          <Pane key={each.name} name={each.name} label={each.label} about={each.about} />
        ))}
      </div>
    </div>
  );
}

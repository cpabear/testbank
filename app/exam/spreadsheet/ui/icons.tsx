/**
 * The ribbon's pictures, drawn for this project. Lines take the current text
 * color (the ribbon's blue); class "a" marks an accent, "k" dark ink, and a
 * leading "f" fills instead of stroking.
 */
import type { ReactNode } from "react";

function small(body: ReactNode) {
  return (
    <svg className="ss-icon" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
      {body}
    </svg>
  );
}

function large(body: ReactNode) {
  return (
    <svg className="ss-icon ss-icon--large" viewBox="0 0 32 32" width="32" height="32" aria-hidden="true">
      {body}
    </svg>
  );
}

const letters = (top: string, bottom: string) => (
  <>
    <text className="f" x="1" y="7.2" fontSize="7.5" fontWeight="700">
      {top}
    </text>
    <text className="fa" x="1" y="15" fontSize="7.5" fontWeight="700">
      {bottom}
    </text>
    <path d="M11.5 2.5v10.5M9 10.5l2.5 2.5 2.5-2.5" />
  </>
);

const funnel = "M2.5 3h11L9.3 8.2v4.3l-2.6 1.3V8.2z";

export const icon = {
  orientation: small(
    <>
      <text className="f" x="1" y="11" fontSize="8" fontWeight="700" transform="rotate(-40 5 10)">
        ab
      </text>
      <path className="a" d="M9 13.5l5-5M14 8.5v3.2M14 8.5h-3.2" />
    </>
  ),
  alignTop: small(<path d="M2 3.5h12M4.5 6.5h7M4.5 9.5h7" />),
  alignMiddle: small(<path d="M4.5 4.5h7M2 8h12M4.5 11.5h7" />),
  alignBottom: small(<path d="M4.5 6.5h7M4.5 9.5h7M2 12.5h12" />),
  alignLeft: small(<path d="M2 3.5h12M2 6.5h8M2 9.5h12M2 12.5h8" />),
  alignCenter: small(<path d="M2 3.5h12M4 6.5h8M2 9.5h12M4 12.5h8" />),
  alignRight: small(<path d="M2 3.5h12M6 6.5h8M2 9.5h12M6 12.5h8" />),
  indentLess: small(
    <>
      <path d="M2 3.5h12M8.5 6.5H14M8.5 9.5H14M2 12.5h12" />
      <path className="a" d="M6.5 8H2M4 6l-2 2 2 2" />
    </>,
  ),
  indentMore: small(
    <>
      <path d="M2 3.5h12M8.5 6.5H14M8.5 9.5H14M2 12.5h12" />
      <path className="a" d="M2 8h4.5M4.5 6l2 2-2 2" />
    </>,
  ),
  wrap: small(
    <>
      <text className="f" x="1" y="7" fontSize="7.5">
        ab
      </text>
      <text className="f" x="1" y="14.5" fontSize="7.5">
        c
      </text>
      <path className="a" d="M13.5 8.5v3h-6M9.3 9.7l-1.8 1.8 1.8 1.8" />
    </>,
  ),
  merge: small(
    <>
      <path d="M1.5 2.5h13v11h-13zM1.5 5.5h13M1.5 10.5h13M6 2.5v3M10 2.5v3M6 10.5v3M10 10.5v3" />
      <path className="a" d="M4 8h8M5.6 6.6 4.2 8l1.4 1.4M10.4 6.6 11.8 8l-1.4 1.4" />
    </>,
  ),
  borders: small(
    <>
      <path className="k" strokeDasharray="1 1.4" d="M2.5 2.5h11v11M2.5 2.5v11M8 2.5v11M2.5 8h11" />
      <path d="M2 13.5h12" strokeWidth="1.6" />
    </>,
  ),
  bucket: small(
    <>
      <path className="k" d="M3 8.5 8 3.5l4.5 4.5-4 4a1.4 1.4 0 0 1-2 0z" />
      <path className="k" d="M6.5 2 9 4.5" />
      <path className="fa" d="M13.3 9.2c.8 1.2 1.2 1.9 1.2 2.5a1.2 1.2 0 0 1-2.4 0c0-.6.4-1.3 1.2-2.5z" />
    </>,
  ),
  sum: small(<path d="M12.5 3.5H4.2L8.6 8l-4.4 4.5h8.3" strokeWidth="1.7" />),
  fillDown: small(
    <>
      <path className="k" d="M2.5 2.5h11v11h-11z" />
      <path className="fk" d="M2.5 2.5h11v2.2h-11z" />
      <path className="a" d="M8 6.5v5M5.8 9.4 8 11.6l2.2-2.2" strokeWidth="1.4" />
    </>,
  ),
  eraser: small(
    <>
      <path className="fa" opacity=".8" d="m9.6 2.6 3.8 3.8-5.2 5.2-3.8-3.8z" />
      <path className="a" d="m4.4 7.8-1.9 1.9 2.8 2.8h2.9" />
    </>,
  ),
  sortUp: small(letters("A", "Z")),
  sortDown: small(letters("Z", "A")),
  filter: small(<path className="f" d={funnel} />),
  filterClear: small(
    <>
      <path className="f" d={funnel} />
      <path className="a" d="m10.5 10.5 4 4M14.5 10.5l-4 4" strokeWidth="1.3" />
    </>,
  ),
  filterAgain: small(
    <>
      <path className="f" d={funnel} />
      <path className="a" d="M14.4 12a2.4 2.4 0 1 1-.9-1.8M14.6 8.8v1.6H13" />
    </>,
  ),
  find: small(
    <>
      <circle cx="6.8" cy="6.8" r="4.3" />
      <path d="m10 10 4.3 4.3" strokeWidth="1.5" />
    </>,
  ),
  goTo: small(<path d="M2 8h11.5M9.8 4.3 13.5 8l-3.7 3.7" />),
  rows: small(
    <>
      <path className="k" d="M1.5 3.5h13v9h-13zM1.5 6.5h13M1.5 9.5h13" />
      <path className="a" d="M5.5 8h5" strokeWidth="1.6" />
    </>,
  ),
  cols: small(
    <>
      <path className="k" d="M3.5 1.5h9v13h-9zM6.5 1.5v13M9.5 1.5v13" />
      <path className="a" d="M8 5.5v5" strokeWidth="1.6" />
    </>,
  ),
  cells: small(
    <>
      <path className="k" d="M1.5 2.5h13v11h-13zM1.5 6h13M1.5 9.5h13M6 2.5v11M10.5 2.5v11" />
      <path className="fa" opacity=".85" d="M6 6h4.5v3.5H6z" />
    </>,
  ),
  sheet: small(
    <>
      <path className="k" d="M1.5 2.5h13v11h-13zM1.5 6h13M1.5 9.5h13M6 2.5v11M10.5 2.5v11" />
      <path className="f" opacity=".5" d="M1.5 2.5h13V6h-13z" />
    </>,
  ),
  height: small(
    <>
      <path className="k" d="M5.5 2.5h9v11h-9z" />
      <path className="a" d="M2.5 3v10M1 4.5 2.5 3 4 4.5M1 11.5 2.5 13 4 11.5" />
    </>,
  ),
  width: small(
    <>
      <path className="k" d="M2.5 2.5h11v8h-11z" />
      <path className="a" d="M3 13.5h10M4.5 12 3 13.5 4.5 15M11.5 12l1.5 1.5-1.5 1.5" />
    </>,
  ),
  decimalMore: small(
    <>
      <text className="f" x="7.5" y="7" fontSize="7" fontWeight="700">
        .0
      </text>
      <text className="f" x="3.5" y="15" fontSize="7" fontWeight="700">
        .00
      </text>
      <path className="a" d="M6 4.5H1.5M3.3 2.7 1.5 4.5l1.8 1.8" />
    </>,
  ),
  decimalLess: small(
    <>
      <text className="f" x="3.5" y="7" fontSize="7" fontWeight="700">
        .00
      </text>
      <text className="f" x="7.5" y="15" fontSize="7" fontWeight="700">
        .0
      </text>
      <path className="a" d="M1.5 12.5H6M4.2 10.7 6 12.5l-1.8 1.8" />
    </>,
  ),
  chevronUp: small(<path className="k" d="m4 10 4-4 4 4" strokeWidth="1.3" />),
  chevronDown: small(<path className="k" d="m4 6 4 4 4-4" strokeWidth="1.3" />),
  chevronLeft: small(<path className="k" d="m10 4-4 4 4 4" strokeWidth="1.3" />),
  chevronRight: small(<path className="k" d="m6 4 4 4-4 4" strokeWidth="1.3" />),

  // ---- The large ones --------------------------------------------------

  styles: large(
    <>
      <path className="k" d="M4.5 5.5h19v15h-19z" />
      <path className="f" opacity=".45" d="M7 8h14v10H7z" />
      <path className="k" d="M28.5 4.5 17 18" strokeWidth="2" />
      <path className="f" d="M17.6 17.2c-2.4.2-3.8 1.6-4 4.4-.1 1.2-.6 2-1.6 2.6 3.4.6 6.6-.8 7.4-3.6.4-1.4-.4-2.8-1.8-3.4z" />
    </>,
  ),
  conditional: large(
    <>
      <path className="k" d="M4.5 4.5h23v19h-23zM4.5 10.8h23M4.5 17.2h23M16 4.5v19" />
      <path fill="#f8696b" d="M5 5h10.5v5.3H5z" />
      <path fill="#ffeb84" d="M5 11.3h10.5v5.4H5z" />
      <path fill="#63be7b" d="M5 17.7h10.5V23H5z" />
      <path fill="#638ec6" d="M16.5 5h9v5.3h-9zM16.5 11.3h5v5.4h-5zM16.5 17.7h7.5V23h-7.5z" />
    </>,
  ),
  textToColumns: large(
    <>
      <path className="k" d="M3.5 7.5h10v17h-10zM18.5 7.5h10v17h-10zM23.5 7.5v17" />
      <path className="f" opacity=".5" d="M3.5 7.5h10v4h-10zM18.5 7.5h10v4h-10z" />
      <path className="a" d="M12 18h8M17.5 15.5 20 18l-2.5 2.5" strokeWidth="1.5" />
    </>,
  ),
  validation: large(
    <>
      <path className="k" d="M4.5 6.5h17v6h-17zM4.5 12.5h17v6h-17z" />
      <path className="a" d="m7.5 9.3 1.8 1.8 3.2-3.4" strokeWidth="1.6" />
      <circle cx="21.5" cy="21.5" r="6" fill="#fff" stroke="#c0392b" strokeWidth="1.5" />
      <path d="m17.4 25.6 8.2-8.2" stroke="#c0392b" strokeWidth="1.5" />
    </>,
  ),
  group: large(
    <>
      <path className="k" d="M12.5 5.5h15v21h-15zM12.5 12.5h15M12.5 19.5h15" />
      <path className="f" opacity=".5" d="M12.5 12.5h15v7h-15z" />
      <path className="a" d="M8.5 9.5h-4v13h4M4.5 16H2" strokeWidth="1.5" />
    </>,
  ),
  ungroup: large(
    <>
      <path className="k" d="M12.5 5.5h15v21h-15zM12.5 12.5h15M12.5 19.5h15" />
      <path className="a" d="M8.5 9.5h-4v4M4.5 18.5v4h4" strokeWidth="1.5" />
      <path d="m2.5 14.5 4 3M6.5 14.5l-4 3" stroke="#c0392b" strokeWidth="1.3" />
    </>,
  ),
  subtotal: large(
    <>
      <path className="k" d="M4.5 5.5h23v21h-23zM4.5 11.5h23M4.5 16.5h23M4.5 21.5h23" />
      <path className="f" opacity=".55" d="M4.5 21.5h23v5h-23z" />
      <path className="a" d="M19 9h-6.5l3 3.5-3 3.5H19" strokeWidth="1.5" />
    </>,
  ),
  showDetail: small(
    <>
      <path className="k" d="M2.5 2.5h11v11h-11z" />
      <path className="a" d="M8 5v6M5 8h6" strokeWidth="1.5" />
    </>,
  ),
  hideDetail: small(
    <>
      <path className="k" d="M2.5 2.5h11v11h-11z" />
      <path className="a" d="M5 8h6" strokeWidth="1.5" />
    </>,
  ),
  cellEditors: large(
    <>
      <path className="k" d="M4.5 6.5h23v15h-23z" />
      <path className="f" opacity=".45" d="M4.5 6.5h23v4h-23z" />
      <path className="a" d="M8 15.5h9" strokeWidth="1.5" />
      <path className="k" d="M20.5 13.5h4v4h-4z" />
      <path className="f" d="M21.4 15l1.1 1.4 1.1-1.4z" />
      <path className="k" d="M12 24.5h8" />
    </>,
  ),
  insertCells: large(
    <>
      <path className="k" d="M5.5 7.5h11v5h-11zM5.5 12.5h11v5h-11zM5.5 17.5h11v5h-11zM11 7.5v15" />
      <path className="f" opacity=".7" d="M19 12.5h8.5v5H19z" />
      <path className="a" d="M24 9.5h-6M20.2 7.3 18 9.5l2.2 2.2" strokeWidth="1.5" />
    </>,
  ),
  deleteCells: large(
    <>
      <path className="k" d="M5.5 7.5h11v5h-11zM5.5 12.5h11v5h-11zM5.5 17.5h11v5h-11zM11 7.5v15" />
      <path strokeDasharray="1.5 1.5" d="M19 12.5h8.5v5H19z" />
      <path className="a" d="m19.5 5.5 6 6M25.5 5.5l-6 6" strokeWidth="1.6" />
    </>,
  ),
  formatCells: large(
    <>
      <path className="k" d="M6.5 9.5h19v14h-19zM6.5 14h19M6.5 18.5h19M13 9.5v14M19.5 9.5v14" />
      <path className="f" opacity=".6" d="M13 14h6.5v4.5H13z" />
      <path className="a" d="M6.5 5.5h19M6.5 4v3M25.5 4v3" />
    </>,
  ),
  sortFilter: large(
    <>
      <text className="f" x="3" y="13" fontSize="13" fontWeight="500">
        A
      </text>
      <text className="fa" x="3.5" y="27" fontSize="13" fontWeight="700" fill="#f2b400">
        Z
      </text>
      <path className="f" d="M13 7h17l-6.3 8.2v8.3l-4.4 2.2v-10.5z" />
    </>,
  ),
  findLarge: large(
    <>
      <circle cx="14" cy="13.5" r="9" strokeWidth="1.6" />
      <path d="m20.5 20 7 7" strokeWidth="2.2" />
    </>,
  ),
  table: large(
    <>
      <path className="f" opacity=".75" d="M4.5 6.5h23V12h-23z" />
      <path className="k" d="M4.5 6.5h23v19h-23zM4.5 12h23M4.5 16.5h23M4.5 21h23M12 6.5v19M20 6.5v19" />
    </>,
  ),
  fx: large(
    <text className="f" x="5" y="23" fontSize="22" fontStyle="italic" fontFamily="Georgia, 'Times New Roman', serif">
      fx
    </text>,
  ),
  customSort: large(
    <>
      <path className="k" d="M4.5 5.5h23v21h-23z" />
      <path className="f" opacity=".7" d="M4.5 5.5h23V10h-23z" />
      <path d="M11 13.5v9M8 19.5l3 3 3-3" strokeWidth="1.5" />
      <path className="a" d="M21 22.5v-9M18 16.5l3-3 3 3" strokeWidth="1.5" />
    </>,
  ),
  filterLarge: large(<path className="f" d="M5 6h22l-8.3 10.5v8.2L13.3 28V16.5z" />),
  duplicates: large(
    <>
      <path className="k" d="M5.5 5.5h13v5h-13zM5.5 10.5h13v5h-13zM5.5 15.5h13v5h-13z" />
      <path className="f" opacity=".6" d="M5.5 10.5h13v5h-13z" />
      <path className="a" d="m20.5 18.5 7 7M27.5 18.5l-7 7" strokeWidth="1.8" />
    </>,
  ),
  zoom: large(
    <>
      <circle cx="14" cy="13.5" r="8.5" strokeWidth="1.5" />
      <path d="m20.3 19.8 7 7" strokeWidth="2.2" />
      <path className="a" d="M10 13.5h8M14 9.5v8" strokeWidth="1.4" />
    </>,
  ),
  zoomFull: large(
    <>
      <path className="k" d="M7.5 4.5h12l5 5v18h-17zM19.5 4.5v5h5" />
      <text className="f" x="8.7" y="21.5" fontSize="8.5" fontWeight="700">
        100
      </text>
    </>,
  ),
  zoomSelection: large(
    <>
      <path className="k" strokeDasharray="2 1.6" d="M4.5 5.5h14v11h-14z" />
      <path className="f" opacity=".35" d="M4.5 5.5h14v11h-14z" />
      <circle cx="19.5" cy="18.5" r="5.5" strokeWidth="1.5" />
      <path d="m23.6 22.6 4.4 4.4" strokeWidth="2" />
    </>,
  ),
  freeze: large(
    <>
      <path className="f" opacity=".7" d="M4.5 6.5h23V12h-23zM4.5 12H12v13.5H4.5z" />
      <path className="k" d="M4.5 6.5h23v19h-23zM4.5 16.5h23M4.5 21h23M20 6.5v19" />
      <path className="k" d="M4.5 12h23M12 6.5v19" strokeWidth="2" />
    </>,
  ),
  unfreeze: large(
    <>
      <path className="k" d="M4.5 6.5h23v19h-23zM4.5 12h23M4.5 16.5h23M4.5 21h23M12 6.5v19M20 6.5v19" />
      <path className="f" opacity=".45" d="M4.5 6.5h23V12h-23z" />
    </>,
  ),
  selectionPane: large(
    <>
      <path d="M13 4.5h14.5v13H13z" fill="#f5c342" stroke="#c99a1c" />
      <path className="k" d="M4.5 12.5h15v13h-15z" fill="#fff" />
      <path className="k" d="M19 19l5.5 2.2-2.3 1 1.5 3-1.2.6-1.5-3-1.9 1.6z" fill="#fff" />
    </>,
  ),
  nameManager: large(
    <>
      <path className="k" d="M5 13.5l8-7h13.5v19H5z" fill="#fff" />
      <circle className="k" cx="10.5" cy="14.5" r="1.6" />
      <path className="f" d="M13 17.5h10v1.4H13zM13 20.8h10v1.4H13z" />
    </>,
  ),
  showFormulas: large(
    <>
      <path className="k" d="M4.5 6.5h23v19h-23zM4.5 12h23" />
      <text className="f" x="8" y="22.5" fontSize="9" fontStyle="italic" fontFamily="Georgia, serif">
        =fx
      </text>
    </>,
  ),
};

/** A book with a mark on its cover, for one shelf of the function library. */
export function libraryIcon(mark: string, accent = false) {
  return large(
    <>
      <path className="f" opacity=".85" d="M7 4.5h16.5a1.5 1.5 0 0 1 1.5 1.5v20a1.5 1.5 0 0 1-1.5 1.5H7z" />
      <path className="k" d="M7 4.5v23" strokeWidth="1.6" />
      <text
        x="16"
        y="20.5"
        fontSize="12"
        fontWeight="700"
        textAnchor="middle"
        fill={accent ? "#ffd45c" : "#fff"}
        stroke="none"
      >
        {mark}
      </text>
    </>,
  );
}

/** A square showing which edges a border command draws. */
export function borderIcon(sides: { top?: number; right?: number; bottom?: number; left?: number; inner?: boolean; double?: boolean }) {
  const edge = (weight: number | undefined, d: string) =>
    weight ? <path className="k" d={d} strokeWidth={weight} /> : null;
  return small(
    <>
      <path stroke="#a9a9a9" strokeDasharray="1 1.4" d="M2.5 2.5h11v11h-11zM8 2.5v11M2.5 8h11" />
      {sides.inner && <path className="k" d="M8 2.5v11M2.5 8h11" />}
      {edge(sides.top, "M2 2.5h12")}
      {edge(sides.right, "M13.5 2v12")}
      {edge(sides.left, "M2.5 2v12")}
      {sides.double ? <path className="k" d="M2 12h12M2 14.2h12" /> : edge(sides.bottom, "M2 13.5h12")}
    </>,
  );
}

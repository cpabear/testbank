import { useEffect, useReducer, useRef, useState } from "react";
import type { PointerEvent } from "react";

import { newSession } from "../engine/session";
import type { Session } from "../engine/session";
import { Spreadsheet } from "./Spreadsheet";
import { classic } from "./skins/classic";
import { SkinProvider, isSkinName, loadSkin } from "./skins/skin";
import type { Skin } from "./skins/skin";

interface SpreadsheetWindowProps {
  open: boolean;
  /** Raises this window above the other tool windows. */
  front: boolean;
  onActivate: () => void;
  onClose: () => void;
}

const MIN_WIDTH = 400;
const MIN_HEIGHT = 300;

interface Box {
  left: number;
  top: number;
  width: number;
  height: number;
}

type Grip = { kind: "move"; dx: number; dy: number } | { kind: "size"; x: number; y: number; box: Box };

/**
 * The scratch spreadsheet's window. It keeps its workbook while closed, so
 * closing it is "save and close"; the workbook lasts as long as the exam does.
 */
export default function SpreadsheetWindow(props: SpreadsheetWindowProps) {
  const { open } = props;
  const [session, update] = useReducer(
    (state: Session, change: (session: Session) => Session) => change(state),
    undefined,
    newSession,
  );
  const frame = useRef<HTMLDivElement>(null);
  const grip = useRef<Grip | null>(null);
  // Null until moved or resized: the stylesheet then decides where it opens.
  const [box, setBox] = useState<Box | null>(null);
  // A prototype look can be tried in place with ?skin=slate, ledger or honey.
  const [skin, setSkin] = useState<Skin>(classic);
  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get("skin");
    if (isSkinName(wanted) && wanted !== "classic") void loadSkin(wanted).then(setSkin);
  }, []);

  // Keep the window on the screen when the browser window shrinks.
  useEffect(() => {
    const onResize = () =>
      setBox((now) =>
        now && {
          ...now,
          left: Math.max(0, Math.min(now.left, window.innerWidth - 80)),
          top: Math.max(0, Math.min(now.top, window.innerHeight - 40)),
        },
      );
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const measured = (): Box => {
    const rect = frame.current!.getBoundingClientRect();
    return { left: rect.left, top: rect.top, width: rect.width, height: rect.height };
  };

  const startMove = (event: PointerEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).closest("button")) return;
    const now = measured();
    grip.current = { kind: "move", dx: event.clientX - now.left, dy: event.clientY - now.top };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const startSize = (event: PointerEvent<HTMLSpanElement>) => {
    grip.current = { kind: "size", x: event.clientX, y: event.clientY, box: measured() };
    event.currentTarget.setPointerCapture(event.pointerId);
    event.stopPropagation();
  };

  const drag = (event: PointerEvent<HTMLElement>) => {
    const held = grip.current;
    if (!held) return;
    if (held.kind === "move") {
      const now = measured();
      setBox({
        ...now,
        left: Math.min(Math.max(event.clientX - held.dx, 0), Math.max(window.innerWidth - now.width, 0)),
        top: Math.min(Math.max(event.clientY - held.dy, 0), Math.max(window.innerHeight - 40, 0)),
      });
    } else {
      const { box: from } = held;
      setBox({
        ...from,
        width: Math.max(MIN_WIDTH, Math.min(from.width + event.clientX - held.x, window.innerWidth - from.left)),
        height: Math.max(MIN_HEIGHT, Math.min(from.height + event.clientY - held.y, window.innerHeight - from.top)),
      });
    }
  };

  const drop = () => {
    grip.current = null;
  };

  return (
    <div
      ref={frame}
      role="dialog"
      aria-label="Spreadsheet"
      hidden={!open}
      className={`exam-window exam-window--sheet${props.front ? " exam-window--front" : ""}`}
      style={box ? { ...box, right: "auto", bottom: "auto" } : undefined}
      onPointerDownCapture={props.onActivate}
    >
      <div
        className="exam-window__titlebar"
        onPointerDown={startMove}
        onPointerMove={drag}
        onPointerUp={drop}
        onPointerCancel={drop}
      >
        <span className="exam-window__title">Spreadsheet</span>
        <button type="button" className="exam-window__save" onClick={props.onClose}>
          Save &amp; Close
        </button>
      </div>
      <SkinProvider value={skin}>
        <Spreadsheet session={session} update={update} active={open} />
      </SkinProvider>
      <span
        className="exam-window__sizer"
        aria-hidden="true"
        onPointerDown={startSize}
        onPointerMove={drag}
        onPointerUp={drop}
        onPointerCancel={drop}
      />
    </div>
  );
}

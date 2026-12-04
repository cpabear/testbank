import { type ReactNode, useEffect, useRef } from "react";

import { GripIcon } from "./icons";
import {
  BOTTOM_MARGIN,
  type Edge,
  type Rect,
  WINDOW_MAX_HEIGHT,
  clampPosition,
  resizeBox,
} from "./layout";
import { useDrag } from "./useDrag";

const EDGES: Edge[] = ["n", "e", "s", "w", "ne", "sw", "nw", "se"];

const viewport = () => ({ width: window.innerWidth, height: window.innerHeight });

interface ExhibitWindowProps {
  title: string;
  rect: Rect;
  zIndex: number;
  onChange: (rect: Rect) => void;
  onActivate: () => void;
  onClose: () => void;
  children: ReactNode;
}

/**
 * A document opened beside the task. It moves by its title bar and resizes by
 * any edge or corner; until it is resized it is as tall as its contents.
 */
export function ExhibitWindow(props: ExhibitWindowProps) {
  const { rect, onChange } = props;
  const windowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    windowRef.current?.focus({ preventScroll: true });
  }, []);

  const move = useDrag(
    (event) =>
      (event.target as HTMLElement).closest("button") ? null : { left: rect.left, top: rect.top },
    (origin, dx, dy) =>
      onChange({
        ...rect,
        ...clampPosition(origin.left + dx, origin.top + dy, rect.width, viewport()),
      }),
  );

  const resize = useDrag(
    (event) => {
      // Measured rather than read from the rect, whose height may still be automatic.
      const box = windowRef.current!.getBoundingClientRect();
      return {
        edge: event.currentTarget.dataset.edge as Edge,
        box: { left: box.left, top: box.top, width: box.width, height: box.height },
      };
    },
    (origin, dx, dy) => onChange(resizeBox(origin.box, origin.edge, dx, dy, viewport())),
  );

  return (
    <div
      ref={windowRef}
      role="dialog"
      aria-label={props.title}
      tabIndex={-1}
      className="exam-window exam-exhibit"
      style={{
        left: rect.left,
        top: rect.top,
        width: rect.width,
        height: rect.height ?? undefined,
        maxHeight:
          rect.height === null
            ? `min(${WINDOW_MAX_HEIGHT}px, calc(100dvh - ${rect.top + BOTTOM_MARGIN}px))`
            : undefined,
        zIndex: props.zIndex,
      }}
      onPointerDownCapture={props.onActivate}
      onKeyDown={(event) => {
        if (event.key === "Escape") props.onClose();
      }}
    >
      <div className="exam-window__titlebar" {...move}>
        <span className="exam-window__title">{props.title}</span>
        <button
          type="button"
          className="exam-window__close"
          aria-label={`Close ${props.title}`}
          onClick={props.onClose}
        >
          ×
        </button>
      </div>
      {/* Focusable so that the keyboard can scroll a long exhibit. */}
      <div className="exam-exhibit__body" tabIndex={0}>
        {props.children}
      </div>
      {EDGES.map((edge) => (
        <div
          key={edge}
          data-edge={edge}
          className={`exam-exhibit__edge exam-exhibit__edge--${edge}`}
          {...resize}
        >
          {edge === "se" && <GripIcon />}
        </div>
      ))}
    </div>
  );
}

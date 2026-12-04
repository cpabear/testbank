import { type PointerEvent, useRef } from "react";

interface DragHandlers {
  onPointerDown: (event: PointerEvent<HTMLElement>) => void;
  onPointerMove: (event: PointerEvent<HTMLElement>) => void;
  onPointerUp: (event: PointerEvent<HTMLElement>) => void;
  onPointerCancel: (event: PointerEvent<HTMLElement>) => void;
}

/**
 * Follows a press-and-drag on an element. `start` returns what the drag should
 * remember, or null to ignore the press; `move` receives it back with how far
 * the pointer has travelled since.
 */
export function useDrag<T>(
  start: (event: PointerEvent<HTMLElement>) => T | null,
  move: (origin: T, dx: number, dy: number) => void,
): DragHandlers {
  const drag = useRef<{ origin: T; x: number; y: number } | null>(null);
  const end = () => {
    drag.current = null;
  };
  return {
    onPointerDown(event) {
      if (event.button !== 0) return;
      const origin = start(event);
      if (origin === null) return;
      drag.current = { origin, x: event.clientX, y: event.clientY };
      event.currentTarget.setPointerCapture(event.pointerId);
    },
    onPointerMove(event) {
      const now = drag.current;
      if (now) move(now.origin, event.clientX - now.x, event.clientY - now.y);
    },
    onPointerUp: end,
    onPointerCancel: end,
  };
}

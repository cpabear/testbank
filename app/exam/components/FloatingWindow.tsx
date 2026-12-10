import { type PointerEvent, type ReactNode, useEffect, useRef, useState } from "react";

interface FloatingWindowProps {
  title: string;
  open: boolean;
  onClose: () => void;
  className?: string;
  /** Raises this window above the other floating one. */
  front: boolean;
  /** Lets the window be dragged anywhere, even past the screen's edges. */
  freeDrag?: boolean;
  /** Opens the window where the stylesheet puts it, not where it was left. */
  reopenInPlace?: boolean;
  onActivate: () => void;
  children: ReactNode;
}

/**
 * A draggable tool window (the calculator, help). It does not block the page:
 * the question stays usable behind it, and it stays open across questions.
 * Only its close button closes it: not Escape, and not a click elsewhere.
 */
export function FloatingWindow(props: FloatingWindowProps) {
  const { open, onClose } = props;
  const windowRef = useRef<HTMLDivElement>(null);
  const grip = useRef<{ dx: number; dy: number } | null>(null);
  // Null until dragged: the stylesheet then decides where the window opens.
  const [position, setPosition] = useState<{ left: number; top: number } | null>(null);

  useEffect(() => {
    if (open) windowRef.current?.focus({ preventScroll: true });
    else if (props.reopenInPlace) setPosition(null);
  }, [open, props.reopenInPlace]);

  if (!open) return null;

  const startDrag = (event: PointerEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).closest("button")) return;
    const box = windowRef.current!.getBoundingClientRect();
    grip.current = { dx: event.clientX - box.left, dy: event.clientY - box.top };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const drag = (event: PointerEvent<HTMLDivElement>) => {
    if (!grip.current) return;
    const left = event.clientX - grip.current.dx;
    const top = event.clientY - grip.current.dy;
    if (props.freeDrag) {
      setPosition({ left, top });
      return;
    }
    const box = windowRef.current!.getBoundingClientRect();
    // Keep the title bar reachable, whatever the pointer does.
    const maxLeft = window.innerWidth - box.width;
    const maxTop = window.innerHeight - 40;
    setPosition({
      left: Math.min(Math.max(left, 0), Math.max(maxLeft, 0)),
      top: Math.min(Math.max(top, 0), Math.max(maxTop, 0)),
    });
  };

  const endDrag = () => {
    grip.current = null;
  };

  return (
    <div
      ref={windowRef}
      role="dialog"
      aria-label={props.title}
      tabIndex={-1}
      className={`exam-window${props.front ? " exam-window--front" : ""} ${props.className ?? ""}`}
      style={position ? { ...position, right: "auto" } : undefined}
      onPointerDownCapture={props.onActivate}
    >
      <div
        className="exam-window__titlebar"
        onPointerDown={startDrag}
        onPointerMove={drag}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        <span className="exam-window__title">{props.title}</span>
        <button
          type="button"
          className="exam-window__close"
          aria-label={`Close ${props.title}`}
          onClick={onClose}
        >
          ×
        </button>
      </div>
      {props.children}
    </div>
  );
}
